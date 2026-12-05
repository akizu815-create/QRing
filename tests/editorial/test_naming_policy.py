import copy
import json
import unittest
import subprocess
import tempfile
from unittest.mock import patch
import scripts.editorial.generate as generator
from pathlib import Path
from scripts.editorial import naming_policy as policy
import test_workflow as fixtures

class NamingPolicyTests(unittest.TestCase):
    def test_own_technical_and_public_names_are_not_private_brands(self):
        a={'title':'株式会社QRingとつながるQR、PHPとQRコードの技術','summary':'警察庁・東京大学の資料','sources':[{'href':'https://www.npa.go.jp/primary'}]}
        self.assertEqual(policy.scan(a)['findings'],[])
        self.assertTrue(policy.scan(a)['humanReviewRequired'])
        self.assertEqual(policy.scan({'title':'inline outline'})['findings'],[])
        self.assertTrue(policy.scan({'title':'Ａｐｐｌｅの製品'})['findings'])
    def test_all_public_fields_links_and_generated_metadata_are_scanned(self):
        a={'seoTitle':'iPhoneの操作','metaDescription':'ChatGPTを評価','summary':'LINEの説明',
           'sections':[{'title':'Googleの機能','blocks':[{'type':'link','href':'https://support.apple.com/help','label':'説明'}]}],
           'image':{'alt':'AirTagを持つ人','src':'/images/own.png'},
           'sources':[{'label':'デンソーウェーブ','href':'https://www.qrcode.com/about/'}],
           'relatedArticleIds':['other'],'openGraph':{'title':'Gemini'},'structuredData':{'citation':'https://help.line.me/line/'}}
        result=policy.scan(a,[{'id':'other','title':'Claudeの使い方'}])
        fields={f['field'] for f in result['findings']}
        for prefix in ['seoTitle','metaDescription','summary','sections','image.alt','sources','relatedArticleIds','openGraph','structuredData']:
            self.assertTrue(any(f.startswith(prefix) for f in fields),prefix)
    def test_internal_research_is_not_publication_permission(self):
        self.assertEqual(policy.scan({'researchNotes':'Apple https://apple.com/','title':'一般的な生活課題'})['findings'],[])
        with self.assertRaisesRegex(ValueError,'representative'):
            policy.review_record({'contentRevision':2,'sources':[{'href':'https://www.apple.com/jp/'}]},True,'確認した')
    def test_domains_and_infrastructure_require_context_not_blanket_permission(self):
        report=policy.scan({'title':'NTTの災害用伝言とSuica','sources':[{'href':'https://www.ntt-east.co.jp/saigai/'}]})
        self.assertTrue(all(f['kind']=='public-infrastructure-context' for f in report['findings']))
        with self.assertRaisesRegex(ValueError,'source/context'):
            policy.review_record({'contentRevision':1,'sources':[{'href':'https://university.example.org/paper'}]},True)
        spoof=policy.scan({'sources':[{'href':'https://agency.go.jp.evil.example/info'}]})
        self.assertEqual(spoof['findings'][0]['kind'],'source-owner-review')
        self.assertTrue(any(f['kind']=='restricted-name' for f in policy.scan({'title':'NTTドコモの通信サービス'})['findings']))
    def test_incident_word_is_review_not_proof_of_breach(self):
        r=policy.scan({'summary':'脆弱性が報告され、予防的にサービス停止。漏えいは調査中。'})
        self.assertTrue(any(f['kind']=='incident-facts-review' for f in r['findings']))
        self.assertFalse(any('confirmedBreach' in f for f in r['findings']))
    def test_audit_report_cannot_overwrite_input(self):
        with tempfile.TemporaryDirectory() as d:
            p=Path(d)/'packet.json'
            text=json.dumps([{'slug':'fixture','title':'一般的な疑問','status':'draft','contentRevision':1}]);p.write_text(text)
            result=subprocess.run(['python3','-m','scripts.editorial.audit_policy','--file',str(p),'--output',str(p)],capture_output=True,text=True)
            self.assertNotEqual(result.returncode,0);self.assertEqual(p.read_text(),text)

    def test_exception_reference_is_record_not_automatic_authorization(self):
        a={'contentRevision':3,'title':'特定ホテルの実証先を掲載する株式会社テストの説明'}
        with self.assertRaises(ValueError):policy.review_record(a,False,'review','representative-decision')
        with self.assertRaises(ValueError):policy.review_record(a,True,'review')
        r=policy.review_record(a,True,'対象版の実際の承認を人が確認したというテスト用記録','synthetic-decision-reference')
        self.assertEqual(r['revision'],3)
        self.assertIn('not authenticated',r['authorizationNotice'])
        with self.assertRaises(ValueError):policy.review_record(a,True,None)

class PolicyIntegrationTests(unittest.TestCase):
    setUp=fixtures.WorkflowTests.setUp
    tearDown=fixtures.WorkflowTests.tearDown
    draft=fixtures.WorkflowTests.draft
    step=fixtures.WorkflowTests.step
    def test_review_requires_separate_policy_attestation_and_audits_revision(self):
        self.draft();self.step('submit')
        with self.assertRaises(ValueError):self.step('verify',attested=True)
        self.step('verify',attested=True,policy_attested=True,policy_note='Synthetic source ownership and all image/metadata checks reviewed.',representative_approval='synthetic-source-classification-decision')
        a=self.step('approve')
        self.assertTrue(any(c['check']==policy.CHECK for c in a['validationResults']))
        detail=json.loads(self.db.execute("SELECT detail_json FROM editorial_events WHERE action='verify'").fetchone()[0])
        self.assertEqual(detail['namingPolicyReview']['revision'],1)
        edited=__import__('scripts.editorial.core',fromlist=['update']).update(self.db,a['id'],1,{'title':'防災訓練の連絡体制を見直す具体的な手順'},'editor')
        self.assertEqual(edited['validationResults'],[])
    def test_known_private_reference_needs_individual_approval_record(self):
        self.article['sources'][0]['href']='https://support.apple.com/example'
        self.evidence[0]['url']=self.article['sources'][0]['href']
        self.draft();self.step('submit')
        with self.assertRaisesRegex(ValueError,'representative'):
            self.step('verify',attested=True,policy_attested=True,policy_note='Needs representative decision')
        self.assertEqual(self.db.execute("SELECT count(*) FROM editorial_events WHERE action='verify'").fetchone()[0],0)

    def test_generated_check_flags_cannot_supply_human_attestation(self):
        self.article['validationResults']=[{'check':policy.CHECK,'passed':True}]
        self.draft();self.step('submit')
        a=__import__('scripts.editorial.core',fromlist=['get']).get(self.db,self.article['id'])['article']
        self.assertEqual(a['validationResults'],[])
        with self.assertRaises(ValueError):self.step('verify',attested=True)
    def test_old_review_cannot_prepare_release_without_new_policy_check(self):
        import scripts.editorial.core as core
        self.draft();self.step('submit')
        self.step('verify',attested=True,policy_attested=True,policy_note='Synthetic owner and full surface review',representative_approval='synthetic-reference')
        a=self.step('approve');a['validationResults']=[r for r in a['validationResults'] if r['check']!=policy.CHECK]
        with self.db:self.db.execute('UPDATE editorial_articles SET article_json=? WHERE id=?',(core.encode(a),a['id']))
        with self.assertRaises(ValueError):core.prepare_release(self.db,'publisher',[{'id':a['id'],'revision':1}])

    def test_planning_defers_private_brand_queries_without_rewriting_search_data(self):
        observations=[{'audience':'personal','categories':['privacy-life'],'query':'AirTagの比較'},
                      {'audience':'personal','categories':['privacy-life'],'query':'個人情報の保護と連絡方法'}]
        with patch.object(generator,'AUDIENCE_ROTATION',['personal']*10),patch.object(generator,'seo_context',return_value={'actions':{'nextArticles':observations}}):
            r=generator.plan(self.db,'2026-11-28')
        self.assertEqual(r['keyword'],observations[1]['query']);self.assertEqual(r['namingPolicyCandidatesDeferred'],1)
        self.assertEqual(r['seo']['nextArticles'],observations)
    def test_brand_topic_is_rejected_before_api_or_budget_reservation(self):
        packet={'keyword':'ChatGPTのサービス比較','sources':self.article['sources'],'evidence':self.evidence,'serviceSpecification':{'version':'fixture'}}
        with fixtures.WorkflowTests.ai_env(self),patch.object(generator,'plan',return_value={'keyword':None}):
            with self.assertRaisesRegex(ValueError,'general theme'):
                generator.generate(self.db,packet,'synthetic-worker',send=lambda _:self.fail('Unapproved topic must not call paid API'))
        self.assertEqual(self.db.execute('SELECT count(*) FROM usage_ledger').fetchone()[0],0)

class ApprovedContextTests(unittest.TestCase):
    def test_qr_developer_and_primary_source_need_context_not_fresh_exception(self):
        a={'contentRevision':1,'title':'QRコードの開発史と株式会社デンソーウェーブ',
           'sources':[{'label':'デンソーウェーブの技術仕様','href':'https://www.qrcode.com/about/error_correction.html'}]}
        r=policy.scan(a)
        self.assertTrue(r['findings'])
        self.assertTrue(all(f['kind']=='qr-development-context' for f in r['findings']))
        with self.assertRaisesRegex(ValueError,'source/context'): policy.review_record(a,True)
        record=policy.review_record(a,True,'代表者の恒久例外：QR開発史と仕様の必要な一次資料。非広告。')
        self.assertEqual(record['representativeApprovalReference'],'')
        self.assertTrue(policy.restricted_topic('デンソーのサービス比較'))
    def test_named_expert_material_still_needs_reliability_and_purpose_note(self):
        a={'contentRevision':1,'sources':[{'href':'https://www.jpn-geriat-soc.or.jp/tool/tool_02'},{'href':'https://www.jpc.or.jp/pdf/r7_02_report.pdf'}]}
        self.assertTrue(all(f['kind']=='expert-material-context' for f in policy.scan(a)['findings']))
        with self.assertRaises(ValueError):policy.review_record(a,True)
        policy.review_record(a,True,'学会・公益法人の専門性・原文・非広告目的を確認')

    def test_exception_does_not_allow_unrelated_private_sources(self):
        a={'contentRevision':1,'title':'QRコードの技術史','sources':[{'href':'https://www.qrcode.com/whatever'},{'href':'https://support.apple.com/help'}]}
        with self.assertRaisesRegex(ValueError,'representative'):policy.review_record(a,True,'QR開発資料を確認')
        spoof=policy.scan({'sources':[{'href':'https://qrcode.com.evil.example/'}]})
        self.assertEqual(spoof['findings'][0]['kind'],'source-owner-review')
    def test_generation_rules_include_limited_exceptions_and_image_uncertainty(self):
        for term in ('学会','公益法人','171/web171','開発史','商標','判読','企業評価'):
            self.assertIn(term,policy.GENERATION_RULES)


class OfficialPrimarySourceTests(unittest.TestCase):
    def setUp(self):
        self.article = {
            'publishedAt': '2027-01-01',
            'contentRevision': 3,
            'title': '緊急連絡先の設定方法',
            'sources': [{'id': 'manual', 'href': 'https://support.apple.com/example'}],
            'claims': [{'sourceIds': ['manual']}],
        }
        self.note = (
            '出典ID: manual\n'
            '公式発行主体、原文、対応機種、主張と掲載の必要性を確認したテスト用記録。\n'
            '掲載判断: 適用可'
        )

    def test_scoped_reference_records_human_review_and_current_revision(self):
        record = policy.review_record(self.article, True, self.note, policy.OFFICIAL_SOURCE_REFERENCE)
        self.assertEqual(record['policyVersion'], policy.VERSION)
        self.assertEqual(record['revision'], 3)
        self.assertEqual(record['findings'][0]['kind'], 'private-source')
        self.assertIn('not authenticated', record['authorizationNotice'])

        self.article['publishedAt'] = '2026-12-31'
        self.assertEqual(policy.scan(self.article)['policyVersion'], policy.PREVIOUS_VERSION)
        with self.assertRaisesRegex(ValueError, 'pre-2027'):
            policy.review_record(self.article, True, self.note, policy.OFFICIAL_SOURCE_REFERENCE)
        legacy = policy.review_record(self.article, True, '旧版の確認', 'recorded-individual-decision')
        self.assertEqual(legacy['policyVersion'], policy.PREVIOUS_VERSION)

    def test_review_holds_unresolved_or_unsupported_sources(self):
        for note in ('別の出典だけ確認', '出典ID: manual\n掲載判断: 保留',
                     self.note + '\n掲載判断: 保留'):
            with self.subTest(note=note), self.assertRaises(ValueError):
                policy.review_record(self.article, True, note, policy.OFFICIAL_SOURCE_REFERENCE)
        self.article['claims'] = []
        with self.assertRaisesRegex(ValueError, 'Link every'):
            policy.review_record(self.article, True, self.note, policy.OFFICIAL_SOURCE_REFERENCE)

    def test_reference_does_not_cover_external_referrals(self):
        self.article['relatedLinks'] = [{'href': 'https://www.apple.com/shop/', 'label': '購入する'}]
        with self.assertRaisesRegex(ValueError, 'only covers technical citations'):
            policy.review_record(self.article, True, self.note, policy.OFFICIAL_SOURCE_REFERENCE)


class PromptCutoverTests(unittest.TestCase):
    setUp = fixtures.WorkflowTests.setUp
    tearDown = fixtures.WorkflowTests.tearDown

    def test_generated_draft_uses_rules_and_version_for_its_publication_day(self):
        for day, version in (
            ('2026-12-31', generator.PREVIOUS_PROMPT_VERSION),
            ('2027-01-01', generator.PROMPT_VERSION),
        ):
            with self.subTest(day=day):
                if day == '2027-01-01':
                    self.db.close()
                    self.db = fixtures.core.connect(str(Path(self.tmp.name) / 'january.sqlite'))
                packet = {
                    'keyword': '防災訓練 連絡網',
                    'sources': [{**self.article['sources'][0], 'checkedAt': day}],
                    'evidence': [{**self.evidence[0], 'checkedAt': day}],
                    'serviceSpecification': {'version': 'fixture-v1'},
                }
                captured = []
                with fixtures.WorkflowTests.ai_env(self), patch.object(generator, 'today', return_value=day), \
                     patch.object(fixtures.core, 'today', return_value=day):
                    result = generator.generate(self.db, packet, 'worker', send=lambda payload: (
                        captured.append(payload) or fixtures.WorkflowTests.response(self)
                    ))
                article = fixtures.core.get(self.db, result['articleId'])['article']
                self.assertEqual(article['promptVersion'], version)
                self.assertEqual(article['status'], 'draft')
                self.assertFalse(article['claims'][0]['verified'])
                prompt = captured[0]['input'][0]['content']
                if day == '2027-01-01':
                    self.assertIn(policy.OFFICIAL_SOURCE_RULES, prompt)
                    self.assertIn(generator.PRODUCTION_RULES, prompt)
                else:
                    self.assertNotIn(policy.OFFICIAL_SOURCE_RULES, prompt)

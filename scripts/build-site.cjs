// Fix one real instant for Next.js and its public snapshot. Never advance time.
const {execFileSync}=require('node:child_process');
const {writeExport}=require('./column-publication-state.cjs');
const path=require('node:path');
const fs=require('node:fs');
const cutoff=process.env.COLUMN_BUILD_AT||new Date().toISOString();
const preview=process.env.CF_PAGES==='1' && !!process.env.CF_PAGES_BRANCH && process.env.CF_PAGES_BRANCH!=='main';
const commit=process.env.COLUMN_SOURCE_SHA||process.env.GITHUB_SHA||process.env.CF_PAGES_COMMIT_SHA||'local';
if (process.env.COLUMN_RELEASES === undefined && !preview && fs.existsSync('.git')) {
 const {recordedReleases}=require('./column-release-commits.cjs');
 process.env.COLUMN_RELEASES=JSON.stringify(recordedReleases());
}
execFileSync(process.execPath,[require.resolve('next/dist/bin/next'),'build'],{stdio:'inherit',env:{...process.env,COLUMN_BUILD_AT:cutoff}});
writeExport(process.cwd(),path.join(process.cwd(),'out'),cutoff,commit,preview);
if (!process.env.COLUMN_BUILD_AT && process.env.GITHUB_ENV) {
 require('node:fs').appendFileSync(process.env.GITHUB_ENV,'COLUMN_BUILD_AT='+cutoff+'\n');
}

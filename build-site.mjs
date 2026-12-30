// Build the customer release in a clean temporary copy. Leave the marketing sources untouched.
import {execFileSync} from 'node:child_process';
import {cpSync,existsSync,mkdtempSync,rmSync,symlinkSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join,resolve} from 'node:path';
const work=mkdtempSync(join(tmpdir(),'gred-pages-'));
try {
  for (const name of ['src','public','index.html','invest','provider','delete-data','privacy-policy','terms-of-service','provider-terms-of-service','provider-privacy-policy','thankyou','invest-success','provider-thankyou','delete-data-success','vite.config.js','seo.mjs','package.json']) {
    cpSync(name,join(work,name),{recursive:true});
  }
  const run=(cmd,args)=>execFileSync(cmd,args,{cwd:work,stdio:'inherit'});
  run('git',['apply','--whitespace=nowarn',resolve('customer-web.patch')]);
  symlinkSync(resolve('node_modules'),join(work,'node_modules'),'junction');
  run(process.execPath,[resolve('node_modules/vite/bin/vite.js'),'build']);
  run(process.execPath,['seo.mjs']);
  for(const f of ['app/login/index.html','app/bookings/index.html','index.html','privacy-policy/index.html','.well-known/assetlinks.json','CNAME']){
    if(!existsSync(join(work,'dist',f)))throw Error('Missing release file '+f);
  }
  cpSync(join(work,'dist'),'dist',{recursive:true});
}finally{rmSync(work,{recursive:true,force:true})}

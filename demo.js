(() => {
 const now=Date.parse('2026-12-21T10:00:00Z'), date=i=>new Date(now-i*3600000).toISOString(), id=(i)=>'00000000-0000-4000-8000-'+String(i).padStart(12,'0');
 const make=(n,fn)=>Array.from({length:n},(_,i)=>fn(i));
 const data={};
 data.users=make(132,i=>({id:id(1000+i),status:i%23===0?'SUSPENDED':'ACTIVE',country_code:'CM',kyc_status:i%3===0?'VERIFIED':'NOT_STARTED',phone_verified_at:date(i+6),created_at:date(i+8),updated_at:date(i+1)}));
 const statuses=['COMPLETED','REFUNDED','FUNDED','SENT','SUCCESS','DRAFT','REFUND_PENDING','PAYOUT_PENDING','COMPLETED','COMPLETED','REFUNDED','CANCELLED'];
 data.tests=make(84,i=>({id:id(2000+i),public_code:'TB-DEMO-'+String(3500+i),status:statuses[i%statuses.length],initiator_id:data.users[i].id,reward_amount:String(20000+(i%9)*10000),service_fee_amount:'2000',total_amount:String(22000+(i%9)*10000),currency:'XAF',created_at:date(i),expires_at:date(i-10),completed_at:i%3===0?date(i):null}));
 const test=i=>data.tests[i%84];
 const finances=(n,sequence,offset)=>make(n,i=>({id:id(offset+i),test_id:test(i).id,status:sequence[i%sequence.length],provider:'PAWAPAY',operator:i%2?'MTN_MOMO_CMR':'ORANGE_CMR',amount:test(i).total_amount,currency:'XAF',provider_reference:id(offset+i),created_at:date(i+1),updated_at:date(i),confirmed_at:sequence[i%sequence.length]==='SUCCEEDED'?date(i):null}));
 data.payments=finances(68,['SUCCEEDED','SUCCEEDED','SUCCEEDED','SUCCEEDED','PENDING','FAILED','REQUIRES_REVIEW','SUCCEEDED','SUCCEEDED','SUCCEEDED'],3000);
 data.payouts=finances(30,['SUCCEEDED','SUCCEEDED','SUCCEEDED','CREATED','PENDING','SUCCEEDED','REQUIRES_REVIEW','SUCCEEDED'],4000).map((r,i)=>({...r,amount_net:test(i).reward_amount,amount_gross:test(i).reward_amount}));
 data.refunds=finances(21,['SUCCEEDED','SUCCEEDED','PENDING','SUCCEEDED','CREATED','SUCCEEDED','SUCCEEDED','REQUIRES_REVIEW'],5000).map((r,i)=>({...r,reason:i%2?'TEST_FAILED':'INVITATION_EXPIRED_24H',payment_id:data.payments[i].id}));
 data.invitations=make(65,i=>({id:id(6000+i),test_id:test(i).id,status:i%5?'SENT':'EXPIRED',channel:'WHATSAPP',created_at:date(i),expires_at:date(i-24)}));
 data.claims=make(35,i=>({id:id(7000+i),test_id:test(i).id,status:['PAID','AUTHORIZED','PENDING_IDENTITY','PAID','DESTINATION_VERIFIED'][i%5],created_at:date(i),expires_at:date(i-24)}));
 data.deposits=data.payments.map((r,i)=>({id:id(8000+i),payment_id:r.id,correspondent:r.operator,initiation_status:r.status==='FAILED'?'REJECTED':'ACCEPTED',attempt_count:1,created_at:r.created_at}));
 data.ledger=make(48,i=>({id:id(9000+i),type:i%2?'PAYOUT_SETTLEMENT':'PAYMENT_CAPTURE',test_id:test(i).id,payment_id:data.payments[i].id,currency:'XAF',created_at:date(i)}));
 data.entries=make(96,i=>({id:id(10000+i),transaction_id:data.ledger[Math.floor(i/2)].id,account_id:id(11000+i%2),side:i%2?'CREDIT':'DEBIT',amount:'22000',currency:'XAF',created_at:date(i)}));
 data.tickets=make(9,i=>({id:id(12000+i),reference:'SUP-DEMO-'+(i+1),user_id:data.users[i].id,test_id:test(i).id,status:i%4===0?'RESOLVED':'OPEN',priority:i%3===0?'HIGH':'NORMAL',assigned_admin_id:null,created_at:date(i),updated_at:date(i)}));
 data.disputes=make(3,i=>({id:id(13000+i),test_id:test(i).id,status:'OPEN',reason_code:'PAYMENT_STATUS',created_at:date(i)}));
 data.approvals=make(2,i=>({id:id(14000+i),action:'REVIEW_REFUND',target_type:'refund',target_id:data.refunds[i].id,status:'PENDING',amount:'22000',currency:'XAF',created_at:date(i)}));
 data.reconciliation=make(3,i=>({id:id(15000+i),status:'OPEN',break_type:'STATUS_MISMATCH',payment_id:data.payments[i].id,created_at:date(i)}));
 data.outbox=make(16,i=>({id:id(16000+i),event_type:'INVITATION_DELIVERY',aggregate_id:test(i).id,status:i%5?'PUBLISHED':'PENDING',attempts:1,created_at:date(i)}));
 data.webhooks=make(20,i=>({id:id(17000+i),provider:'PAWAPAY',event_type:'DEPOSIT',signature_verified:true,payment_id:data.payments[i].id,received_at:date(i),processed_at:date(i)}));
 data.countries=[{code:'CM',name:'Cameroun',default_currency:'XAF',min_reward_amount:'20000',enabled:true,updated_at:date(0)}];
 data.fees=[{id:id(18000),name:'Commission TrueBond',country_code:'CM',currency:'XAF',operation_type:'SERVICE',fixed_amount:'2000',rate_bps:0,version:2,active:true,created_at:date(0)},{id:id(18001),name:'pawaPay Sandbox',country_code:'CM',currency:'XAF',provider:'PAWAPAY',operation_type:'COLLECTION',fixed_amount:'0',rate_bps:0,version:3,active:true,created_at:date(0)}];
 data.admins=[{id:id(19000),display_name:'Admin démo',status:'ACTIVE',created_at:date(0)}];
 data.audit=make(12,i=>({id:id(20000+i),actor_type:'ADMIN',admin_user_id:id(19000),action:'PORTAL_LIST',target_type:'tests',created_at:date(i)}));
 window.DEMO={
  sections:role=>Object.keys(CATALOG).filter(k=>CATALOG[k].roles.includes(role)),
  list:(key,page,q,status)=>{let rows=data[key].filter(r=>(!q||Object.values(r).some(v=>String(v??'').toLowerCase().includes(q.toLowerCase())))&&(!status||r[CATALOG[key].status]===status));return {rows:rows.slice((page-1)*25,page*25),total:rows.length,page,pageSize:25}},
  dashboard:role=>{const groups={},amounts={};for(const key of ['users','tests','payments','payouts','refunds','claims','tickets']){if(!CATALOG[key].roles.includes(role))continue;const counts={};data[key].forEach(r=>counts[r.status]=(counts[r.status]||0)+1);groups[key]=Object.entries(counts).map(([status,count])=>({status,count}));if(['payments','payouts','refunds'].includes(key)) amounts[key]=[{currency:'XAF',amount:String(data[key].filter(r=>r.status==='SUCCEEDED').reduce((s,r)=>s+BigInt(r.amount_net??r.amount),0n))}]}return {groups,amounts,generatedAt:date(0)}},
  claim:id=>{const r=data.tickets.find(r=>r.id===id);if(!r||r.assigned_admin_id||['RESOLVED','CLOSED'].includes(r.status))throw Error('Ticket indisponible');r.assigned_admin_id='DEMO-ADMIN';return {ok:true}}
 };
})();

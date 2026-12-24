// Preserve existing project slugs even if the visible title changes.
module.exports=require('../identities/studio.cjs').map(
 ({id,title,en,de,ink,action,draw})=>[id,title,title,en,de,ink,'breath',action,draw])

// TASK-007K visual-only adapter. Does not own layout, economy, seats or order state.
import art from '../art/placeableArt007K.json' with {type:'json'};
export const placeableSources=art.sources;
export const placeableManifest=art.placeables;
export function placeableFrame(sku,rotation=0){
 const item=art.placeables[sku];
 if(!item||!Number.isInteger(rotation)||rotation<0||rotation>3)return null;
 const f=item.frames[rotation], [w,h]=item.size, scale=item.worldWidth/w;
 const [ax,ay]=item.anchorPx;
 return {...f,sku,key:'007k-'+sku,width:w*scale,height:h*scale,anchorX:(f.flipX?w-ax:ax)*scale,anchorY:ay*scale,layer:item.layer};
}
export function drawPlaceable(ctx,images,o,x,y,alpha=1){
 const f=placeableFrame(o?.sku,o?.r??0), im=f&&images[f.key];
 if(!f||!im)return false;
 ctx.save();ctx.globalAlpha*=alpha;
 if(f.flipX){ctx.translate(x,y);ctx.scale(-1,1);ctx.drawImage(im,-(f.width-f.anchorX),-f.anchorY,f.width,f.height)}
 else ctx.drawImage(im,x-f.anchorX,y-f.anchorY,f.width,f.height);
 ctx.restore();return true;
}
// Supply a confirmed product key ("black"/"milk", or explicit catalog icon).
// No order guessing, no finance mutations. x/y refers to hand contact point.
export function drawCarryProduct(ctx,images,product,x,y,height=25){
 const sku=product==='black'?'coffee_black':product==='milk'?'coffee_milk':product;
 if(!['coffee_black','coffee_milk'].includes(sku)||!images['007k-'+sku])return false;
 const [w,h]=art.products[sku].size,width=height*w/h;
 ctx.drawImage(images['007k-'+sku],x-width/2,y-height*.65,width,height);return true;
}

export function placeableThumbnail(sku){return art.placeables[sku]?placeableSources['007k-'+sku]:undefined}
export function productImage(product){return art.products[product]?placeableSources['007k-'+product]:undefined}

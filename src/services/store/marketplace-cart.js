const KEY='pluits.marketplace.cart.v1';
const read=()=>{try{const value=JSON.parse(localStorage.getItem(KEY)||'[]');return Array.isArray(value)?value:[];}catch{return [];}};
const write=items=>{try{localStorage.setItem(KEY,JSON.stringify(items));}catch{};window.dispatchEvent(new CustomEvent('pluits:cart-updated',{detail:{items}}));return items;};
export const getCartItems=()=>read();
export const getCartCount=()=>read().reduce((sum,item)=>sum+Math.max(0,Number(item.quantity)||0),0);
export const addToCart=(product,{quantity=1,options={},variantLabel=''}={})=>{
 if(!product)return read();
 const key=String(product.id)+'::'+JSON.stringify(options||{});
 const items=read();const existing=items.find(item=>item.key===key);
 if(existing)existing.quantity=Math.min(99,existing.quantity+Math.max(1,Number(quantity)||1));
 else items.push({key,productId:String(product.id),product:{id:product.id,name:product.name,image:product.image,alt:product.alt,price:product.price,old:product.old,category:product.category,kind:product.kind,seller:product.seller},quantity:Math.max(1,Math.min(99,Number(quantity)||1)),options,variantLabel});
 return write(items);
};
export const updateCartQuantity=(key,quantity)=>write(read().map(item=>item.key===key?{...item,quantity:Math.max(1,Math.min(99,Number(quantity)||1))}:item));
export const removeCartItem=key=>write(read().filter(item=>item.key!==key));
export const clearCart=()=>write([]);
export const resolveCartProducts=()=>read().filter(item=>item.product&&item.productId);

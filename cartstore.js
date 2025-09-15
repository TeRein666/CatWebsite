import { reactive , watch , toRaw} from 'vue'

const CART_KEY = 'catweb.cart.v1'
const TTL_MS = 30 * 24 * 60 * 60 * 1000


// 創建一個響應式的購物車狀態
export const cartStore = reactive({
    items: [],
    showWarning: false,
    

    // 載入本地購物車 
    load(){
        try{
            const raw = localStorage.getItem(CART_KEY)
            if(!raw) return
            
            const data = JSON.parse(raw)

            if(!data || !Array.isArray(data.items)) return  
             
            if(typeof data.expiresAt === 'number' && Date.now() > data.expiresAt){
                localStorage.removeItem(CART_KEY)
                return
            }
            this.items = data.items
        }catch(e){
            console.warn('cart parse error:' , e)
        }
    },

    // 儲存本地購物車 
    save(){
        const payload = {
            items: this.items.map(i => ({ ...toRaw(i) })),
            expiresAt: Date.now() + TTL_MS,
        }
        localStorage.setItem(CART_KEY,JSON.stringify(payload))
    },

    
    // === 新增：初始化（請在入口呼叫一次）===
    init() {
        if (typeof window !== 'undefined') {
            this.load()
            // 多分頁同步
            window.addEventListener('storage', (e) => {
                if (e.key === CART_KEY) this.load()
            })
            // 自動持久化
            watch(
                () => this.items,
                () => this.save(),
                { deep: true }
            )
        }
    },



    // 添加商品到購物車
    // quantity_cat是要加進來的數量 stock是庫存
    addToCart({name, price, img, color, quantity_cat, stock}) { 
        
        
        // 檢查是否已存在相同商品
        
        const existingItem = this.items.find(item => item.name === name)
        const totalQuantity = existingItem ? existingItem.quantity + quantity_cat : quantity_cat
        
        // 檢查庫存
        
        if (totalQuantity > stock) {
            this.showWarning = true
            return false   
            
        }else{
            this.showWarning = false
        }       
        
        
        
        
        if (existingItem ) {
            if (totalQuantity > stock) {
                return false               
            }else{
                existingItem.quantity += quantity_cat
            }
            
        } else {
            this.items.push({
                image: `https://localhost:7113${img}`,
                name: name,
                color: color,
                price: price,
                quantity: quantity_cat
            })
        }
        
        return true
    },
    
    // 從購物車移除商品
    removeItem(index) {
        this.items.splice(index, 1)
    },
    
    // 關閉警告
    closeWarning() {
        this.showWarning = false
    },

    // 清空
    clear() {
        this.items = []
        localStorage.removeItem(CART_KEY)
    },
    
    // 獲取購物車商品數量
    //get cartItemCount() {
    //    return this.items.length
    //}
})
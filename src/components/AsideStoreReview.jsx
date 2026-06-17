import { Star, Tag, ShieldCheck , TreePine  } from "lucide-react";
export default function AsideStoreReview(){
    return(
        <>
            <div className="bg-white border border-stone-200/80 rounded-2xl p-5 sm:p-6 shadow-sm w-full max-w-sm text-left">
      
                {/* Four-Column Horizontal Meta Feature Ledger Row */}
              <div className="grid grid-cols-2  gap-4 ">
                
                {/* Metric Unit 1: Rating */}
                <div className="flex items-center space-x-2.5">
                  <Star className="w-5 h-5 text-amber-400 fill-amber-400 flex-shrink-0" />
                  <div>
                    <p className="text-xs font-black text-stone-900 leading-none">4.8</p>
                    <p className="text-[10px] text-stone-500 font-medium mt-1">(421 reviews)</p>
                  </div>
                </div>

                {/* Metric Unit 2: Coupon Count */}
                <div className="flex items-center space-x-2.5">
                  <div className="w-8 h-8 rounded-lg bg-stone-100 text-stone-600 flex items-center justify-center flex-shrink-0">
                    <Tag className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-black text-stone-900 leading-none">12</p>
                    <p className="text-[10px] text-stone-500 font-medium mt-1">Active Coupons</p>
                  </div>
                </div>

                {/* Metric Unit 3: Verification Lock */}
                <div className="flex items-center space-x-2.5">
                  <div className="w-8 h-8 rounded-lg bg-stone-100 text-[var(--color-primary-green)] flex items-center justify-center flex-shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-black text-stone-900 leading-none">Verified Daily</p>
                    <p className="text-[10px] text-stone-500 font-medium mt-1">Hand-checked</p>
                  </div>
                </div>

                {/* Metric Unit 4: Individual Tree Counter */}
                <div className="flex items-center space-x-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#EAF7EF] text-[var(--color-primary-green)] flex items-center justify-center flex-shrink-0">
                    <TreePine className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-black text-stone-900 leading-none">8,420</p>
                    <p className="text-[10px] text-stone-500 font-medium mt-1">Trees Planted</p>
                  </div>
                </div>

              </div>

            </div>
        </>
    )
}
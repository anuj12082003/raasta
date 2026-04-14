import { suggestions } from "@/app/_components/Hero";
import React from "react";

function EmptyBoxState({onSelectOption}:any){
    return (
        <div className="mt-7">
        <h2 className="font-bold text-xl text-center">Start planning new trip using AI assistant</h2>
        <div className="flex flex-col gap-5 mt-7">
                  {suggestions.map((item, index) => {
                    
                    const Icon = item.icon;
                    return (
                      <div
                        key={index}
                        onClick={()=>onSelectOption(item.title)}
                        className="flex items-center gap-2 border rounded-full px-4 py-2 cursor-pointer
                                   transition-all hover:border-primary hover:text-primary group"
                      >
                        <Icon className={`h-5 w-5 ${item.color} group-hover:text-white`} />
                        <h2 className="text-sm">{item.title}</h2>
                      </div>
                    );
                  })}
                </div>
        </div>
    )
}

export default EmptyBoxState;
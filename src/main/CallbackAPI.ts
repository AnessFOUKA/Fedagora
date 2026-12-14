import type { CallbackAPI, CallbackAPILimitedMethods, CallbackAPIRootMethods } from "./types.js";

let callbackAPI: CallbackAPI={};

export let callbackAPILimitedMethods: CallbackAPILimitedMethods={
    call(name, ...args) {
        try{
            if(callbackAPI[name]==undefined){
                throw new Error(`${name} callback not found`);
            }else{
                callbackAPI[name].beforeCall();
                const result=callbackAPI[name].onCall(...args);
                callbackAPI[name].afterCall();
                return result;
            }
        }catch(error){
            const message=error instanceof Error?error.message:`${error}`;
            throw new Error(message);
        }
    },
    beforeCall(name, callback) {
        try{
            if(callbackAPI[name]==undefined){
                throw new Error(`${name} callback not found`);
            }else{
                callbackAPI[name].beforeCall=callback;
            }
        }catch(error){
            const message=error instanceof Error?error.message:`${error}`;
            throw new Error(message);
        }
    },
    afterCall(name, callback) {
        try{
            if(callbackAPI[name]==undefined){
                throw new Error(`${name} callback not found`);
            }else{
                callbackAPI[name].afterCall=callback;
            }
        }catch(error){
            const message=error instanceof Error?error.message:`${error}`;
            throw new Error(message);
        }
    },
};

export let callbackAPIRootMethods: CallbackAPIRootMethods={
    ...callbackAPILimitedMethods,
    set(name, callback) {
        if(callbackAPI[name]==undefined){
            callbackAPI[name]={
                beforeCall:()=>{},
                afterCall:()=>{},
                onCall:callback
            };
        }else{
            callbackAPI[name].onCall=callback;
        }
    },
    unset(name) {
        try{
            if(callbackAPI[name]==undefined){
                throw new Error(`${name} callback not found`);
            }else{
                delete callbackAPI[name];
            }
        }catch(error){
            const message=error instanceof Error?error.message:`${error}`;
            throw new Error(message);
        }
    },
}
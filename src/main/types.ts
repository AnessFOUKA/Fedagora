export interface ScriptData{
    name: string,
    status: boolean
};

/*
set
unset
call

before call
after call
*/
export type LifeCycleCallback=()=>void;

export type Callback=(...args: any[])=>any;

export interface CallbackAPIEntry{
    beforeCall:LifeCycleCallback,
    afterCall:LifeCycleCallback,
    onCall:Callback
};

export type CallbackAPI=Record<string,CallbackAPIEntry>;

export interface CallbackAPILimitedMethods{
    call: (name: string, ...args: any)=>any,
    beforeCall: (name: string, callback: LifeCycleCallback)=>void,
    afterCall: (name: string, callback: LifeCycleCallback)=>void
};

export interface CallbackAPIRootMethods extends CallbackAPILimitedMethods{
    set: (name: string, callback: Callback)=>void,
    unset: (name: string)=>void
};



export type RootRESTMainFunction=()=>void;

export type LimitedRESTMainFunction=()=>void;

export interface RESTMainFunctions{
    root:RootRESTMainFunction[],
    limited:LimitedRESTMainFunction[]
};
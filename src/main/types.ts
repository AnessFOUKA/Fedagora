export interface ScriptData{
    name: string,
    status: boolean
};


type ScriptCallback=(...attributes: any)=>any;
type CallbackAPI = Record<string,ScriptCallback>;
//créer le crud puis créer les évenements
//type d'évènement : before<action>, after<action>
export interface LimitedCallbackAPIMethods{
    call: (name: string, ...attr: any)=>any;
    beforeCall: ()=>void,
    afterCall: ()=>void

}

export interface RootCallbackAPIMethods extends LimitedCallbackAPIMethods{
    set: (name: string, scriptCallback: ScriptCallback)=>void
    beforeSet: ()=>void,
    afterSet: ()=>void,
    unset: (name: string)=>void;
    beforeUnset: ()=>void,
    afterUnset: ()=>void
}

export type RootRESTMainFunction=()=>void;

export type LimitedRESTMainFunction=()=>void;

export interface RESTMainFunctions{
    root:RootRESTMainFunction[],
    limited:LimitedRESTMainFunction[]
};
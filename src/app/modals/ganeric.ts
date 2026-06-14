export interface Ires<T>{
    msg : string;
    data : T
}

export interface Ipass{
     id: string;
    fullname: string;
    ckeckedIn: boolean;
    checkInDate: number | null;
    children: Ipasschild[] | null;
}

export interface Ipasschild{
    name : string
    age : number
}

export interface Iproduct {
    pName: string;
    Pdetail: string;
    pStatus: IEnumProduct;
    pId: string;
}

export enum IEnumProduct {
    Inprogress = 'Inprogress',
    Dispatch = 'Dispatch',
    Delivered = 'Delivered'
}

export interface Istd{
    id: string;
    fname: string;
    lname: string;
    email: string;
    contact: string;
    isActive: boolean;
}

export interface Itodo{
    todoItem : string
    todoId : string
}
interface  Employee {
        name:string,
        id:number,
        depertment:string,
        salery?:number,
}

const mark : Employee={
    name:'Mark',
    id:101,
    depertment:'eng',
    salery:750000000,

}
const bill: Employee={
    name:'Mark',
    id:101,
    depertment:'eng',
    // salery:/,

}

const team:Employee[]=[mark,bill,{
    name:'Alice',    
    id:103,
    depertment:'marketing'
}]

function pr
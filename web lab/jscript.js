let t =60;
if(t>=100){
    document.writeln("boiling");
}else if(t<=70 && t<100){
    document.writeln("hot");
}else if(t<=50 && t<70){
    document.writeln("warm");
}else{
    document.writeln("cold");
}
let day ="2";
switch(day){
    case "1":
        document.writeln("sunday");
        break;
    case "2":
        document.writeln("monday");
        break;
    default:
        document.writeln("not a day");    
}

let temp = (t>=100) ? "boiling" : "not boiling";
let tem;
if(t>=100){
    tem="boiling";
}else{
    temp="not boiling";
}

for (var i=1;i<4;i++){
    document.writeln(i);
}

var w =3;
while(w<5){
    document.writeln(w);
    w++;
}
document.writeln("finished");

do{
    document.writeln(w);
    w++;
}while(w<5);
document.writeln("finished");
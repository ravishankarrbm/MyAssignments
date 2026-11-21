// 1. Accept a student's mark as input.
// 2. Check whether the mark is within the valid range of 0 to 100.
// 3. Use an if...else if...else ladder to identify the grade.
// 4. Display the grade or an invalid-mark message.
// 5. Handle boundary values correctly (for example, 89, 90, 49 and 50)

var mark = 100;

if(mark>=90 && mark<=100){
    console.log("Input mark "+ mark +" belongs to Grade A");
}
else if(mark>=80 && mark<=90){
    console.log("Input mark "+ mark +" belongs to Grade B");
}
else if(mark>=70 && mark<=80){
    console.log("Input mark "+ mark +" belongs to Grade C");
}
else if(mark>=60 && mark<=70){
    console.log("Input mark "+ mark +" belongs to Grade D");
}
else if(mark>=50 && mark<=60){
    console.log("Input mark "+ mark +" belongs to Grade E");
}
else if(mark>=0 && mark<=49){
    console.log("Input mark "+ mark +" considered as fail");
}
else{
    console.log("Input mark "+ mark +" considered as invalid mark");
}
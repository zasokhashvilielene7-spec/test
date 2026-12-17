function maxOrZero(m,n) {
    if (m > n) return m;
        if (n > m) return n;
        return 0;
    }
    console.log("i",maxOrZero(10,5));
    console.log("i",maxOrZero(4,9));
    console.log("i",maxOrZero(6,6));

    function sumTwoNumbers(a,b){
        return a+b;
    }
    const sumResult = sumTwoNumbers(12,8);
    console.log("2", sumResult);

    function printNameAndSurname() {
        console.log( "Elene Zasokhashvili");
    }
    printNameAndSurname();

    function sumOneToTen() {
        let sum = 0; 
        for (let i = 1; i <= 10; i++) {
            sum += i;
        }
        console.log(sum);
    }
    sumOneToTen();


    function multiplyUpTTo(n){
        let result = 1;
        for (let i = 1; i <= n; i++) {
            result *= i;
        }
        return result;
    }
    console.log(multiplyUpTTo(3));


    function sumEvenUpTo(n) {
        let sum = 0;
        for (let i = 2; i <= n; i += 2) {
            sum += i;
        }
        return sum;
    }
    console.log(sumEvenUpTo(10));


    function printoddupto(n) {
        for (let i = 1; i <= n; i += 2) console.log(i);
    }
    printoddupto(9);


    function countdownlist(n){
        let result="";
        for (let i = n; i >= 1; i--) {
            result += i + " ";
            return result.trim();
        }
    }
    console.log(countdownlist(5));


    const user={
        firstName:"Elene",
        lastName:"Zasokhashvili",
        age:20,
    };
function getfullname(person){
    return person.firstName + " " + person.lastName;

}
console.log(getfullname(user));
            
        
document.write("Welcome to JS<br/>")
function greet() {
    const name = "Raj Deep"
    document.write("Welcome to JS part of function")
    document.write("Hello, " + name)
}
greet()
document.write("<br/>End of script "+name)
// This will throw an error because 'name' is not defined in this scope.
for(var i=0;i<1000;i++){

}
document.write(i)
for(let j=0;j<1000;j++){

}
document.write(j)
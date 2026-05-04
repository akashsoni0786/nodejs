import fs from 'fs';
import readline from 'readline';
const FILE = 'todos.json';
const rl = readline.createInterface({
    input:process.stdin,
    output:process.stdout
});

if(!fs.existsSync(FILE)){
    fs.writeFileSync(FILE, JSON.stringify([]));
}
const loadFile = () => {
    const data = fs.readFileSync(FILE);
    return JSON.parse(data);
}
const saveFile = (todos) => {
    fs.writeFileSync(FILE, JSON.stringify(todos,null,2));
}
const addTodo = () => {
    rl.question("Enter todo : ",(todo)=>{
        const todos = loadFile();
        todos.push(todo);
        saveFile(todos);
        console.log('Todo added successfully!');
        showMenu();
    })
}
const listTodos = () => {
    const todos = loadFile();
    console.log('\n========== Todos ================\n');
    todos.forEach((todo, index) => {
        console.log(`${index + 1}. ${todo}`);
    });
    showMenu();
}
const deleteTodo = () => {
    const todos = loadFile();
    console.log('\n========== Todos ================\n');
    todos.forEach((todo, index) => {
        console.log(`${index + 1}. ${todo}`);
    });
    rl.question('Enter the number of the todo to delete: ', (input) => {
        const index = parseInt(input) - 1;
        if (index >= 0 && index < todos.length) {
            todos.splice(index, 1);
            saveFile(todos);
            console.log('Todo deleted successfully!');
        } else {
            console.log('Invalid todo number.');
        }
        showMenu();
    });
}
const showMenu = () => {
    console.log('\n========== Todo App ================\n');
    console.log('1. Add Todo\n');
    console.log('2. List Todos\n');
    console.log('3. Delete Todo\n');
    console.log('4. Exit\n');
    rl.question('Choose an option: ', (option) => {
        switch(option){
            case '1':
                addTodo();
                break;
            case '2':
                listTodos();
                break;
            case '3':
                deleteTodo();
                break;
            case '4':
                console.log('Goodbye!');
                rl.close();
                break;
            default:
                console.log('Invalid option. Please try again.');
                showMenu();
        }
    });

}
showMenu();
class TodoApp {
    // Array<Todo> 
    todos = [];
    nextId = 1;
    constructor() { }
    // 할 일 추가
    addTodo(text) {
        const todo = { id: this.nextId++, text, completed: false };
        this.todos.push(todo);
    }
    listTodos() {
        console.log('📌 Todo List');
        this.todos.forEach((todo) => {
            console.log(`[${todo.completed ? '✔' : ' '}](${todo.id}) ${todo.text}`);
        });
    }
    toggleTodo(id) {
        const todo = this.todos.find((todo) => todo.id === id);
        if (todo) {
            todo.completed = !todo.completed;
        }
    }
    removeTodo(id) {
        this.todos = this.todos.filter((todo) => todo.id !== id);
    }
}
const app = new TodoApp();
app.addTodo('밥먹기');
app.addTodo('운동하기');
app.addTodo('청소하기');
app.addTodo('잠자기');
app.listTodos();
app.toggleTodo(1);
app.listTodos();
//app.removeTodo(2);
app.listTodos();
export {};

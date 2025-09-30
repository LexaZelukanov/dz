class TodoList {
    constructor(name) {
        this.name = name;
        this.tasks = [];
        this.nextId = 1;
    }

    addTask(description) {
        const task = {
            id: this.nextId++,
            description,
            completed: false,
            createdAt: new Date().toISOString(),
        };
        this.tasks.push(task);
    }

    completeTask(taskId) {
        const taskIndex = this.tasks.findIndex((task) => task.id === taskId);
        if (taskIndex !== -1) {
            this.tasks[taskIndex].completed = true;
        }
    }

    deleteTask(taskId) {
        this.tasks = this.tasks.filter((task) => task.id !== taskId);
    }

    getAllTasks() {
        return [...this.tasks];
    }

    getCompletedTasks() {
        return this.tasks.filter((task) => task.completed);
    }

    getPendingTasks() {
        return this.tasks.filter((task) => !task.completed);
    }

    getTaskCount() {
        const total = this.tasks.length;
        const completed = this.tasks.filter((task) => task.completed).length;
        const pending = total - completed;
        return { total, completed, pending };
    }
}

const myTodo = new TodoList("Мои задачи");

myTodo.addTask("Купить молоко");
myTodo.addTask("Сделать домашку");
myTodo.addTask("Позвонить маме");

myTodo.completeTask(1);

console.log(myTodo.getTaskCount());

myTodo.deleteTask(2);

console.log(myTodo.getPendingTasks());
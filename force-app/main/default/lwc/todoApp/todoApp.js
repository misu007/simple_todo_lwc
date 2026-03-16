import { LightningElement, track } from 'lwc';

export default class TodoApp extends LightningElement {
    @track todos = [];
    newTodoDescription = '';
    newTodoPriority = 'medium';

    priorityOptions = [
        { label: '高', value: 'high' },
        { label: '中', value: 'medium' },
        { label: '低', value: 'low' }
    ];

    get hasTodos() {
        return this.todos.length > 0;
    }

    get completedCount() {
        return this.todos.filter(todo => todo.completed).length;
    }

    get totalCount() {
        return this.todos.length;
    }

    handleDescriptionChange(event) {
        this.newTodoDescription = event.target.value;
    }

    handlePriorityChange(event) {
        this.newTodoPriority = event.detail.value;
    }

    handleAddTodo() {
        if (!this.newTodoDescription.trim()) {
            return;
        }

        const newTodo = {
            id: Math.random().toString(36).slice(-8),
            description: this.newTodoDescription,
            priority: this.newTodoPriority,
            completed: false,
            createdAt: new Date().toLocaleString('ja-JP')
        };

        this.todos = [...this.todos, newTodo];
        this.newTodoDescription = '';
        this.newTodoPriority = 'medium';

        // 入力フィールドをクリア
        const inputField = this.template.querySelector('lightning-input[data-id="description"]');
        if (inputField) {
            inputField.value = '';
        }
    }

    handleToggleComplete(event) {
        const todoId = event.target.dataset.id;
        this.todos = this.todos.map(todo => {
            if (todo.id === todoId) {
                return { ...todo, completed: !todo.completed };
            }
            return todo;
        });
    }

    handleDeleteTodo(event) {
        const todoId = event.target.dataset.id;
        this.todos = this.todos.filter(todo => todo.id !== todoId);
    }

    handleClearCompleted() {
        this.todos = this.todos.filter(todo => !todo.completed);
    }
}

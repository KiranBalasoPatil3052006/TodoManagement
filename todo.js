 (() => {
    const todoInput = document.getElementById('todo-input');
    const addBtn = document.getElementById('add-btn');
    const todoList = document.getElementById('todo-list');
    const clearBtn = document.getElementById('clear-btn');

    // Helpers for animation and DOM
    function animateAdd(el) {
      el.classList.add('fade-enter');
      setTimeout(() => el.classList.remove('fade-enter'), 350);
    }
    function animateRemove(el) {
      return new Promise(resolve => {
        el.classList.add('fade-exit');
        el.addEventListener('animationend', () => resolve());
      });
    }

    // Create a todo list item element
    function createTodoItem(text) {
      const li = document.createElement('li');
      li.className = 'list-item';
      li.setAttribute('tabindex', '-1');

      // Editable text input for modification
      const todoText = document.createElement('input');
      todoText.type = 'text';
      todoText.value = text;
      todoText.setAttribute('aria-label', 'Todo text editable');
      todoText.spellcheck = false;

      // Buttons container
      const btnGroup = document.createElement('div');
      btnGroup.className = 'btn-group';

      // Right (complete) button
      const btnRight = document.createElement('button');
      btnRight.className = 'btn-icon right';
      btnRight.setAttribute('aria-label', 'Mark as completed');
      btnRight.title = 'Mark as completed';
      btnRight.innerHTML = '✔️';

      // Wrong (incomplete) button
      const btnWrong = document.createElement('button');
      btnWrong.className = 'btn-icon wrong';
      btnWrong.setAttribute('aria-label', 'Mark as not completed');
      btnWrong.title = 'Mark as not completed';
      btnWrong.innerHTML = '❌';

      // Delete button
      const btnDelete = document.createElement('button');
      btnDelete.className = 'btn-icon delete';
      btnDelete.setAttribute('aria-label', 'Delete todo');
      btnDelete.title = 'Delete todo';
      btnDelete.innerHTML = '🗑️';

      // Append buttons
      btnGroup.appendChild(btnRight);
      btnGroup.appendChild(btnWrong);
      btnGroup.appendChild(btnDelete);

      li.appendChild(todoText);
      li.appendChild(btnGroup);

      // Event listeners for buttons
      btnRight.addEventListener('click', () => {
        li.classList.add('completed');
      });

      btnWrong.addEventListener('click', () => {
        li.classList.remove('completed');
      });

      btnDelete.addEventListener('click', async () => {
        await animateRemove(li);
        li.remove();
      });

      return li;
    }

    // Add new todo item handler
    function addTodo() {
      const text = todoInput.value.trim();
      if (text === '') {
        todoInput.focus();
        return;
      }
      const todoItem = createTodoItem(text);
      todoList.appendChild(todoItem);
      animateAdd(todoItem);
      todoInput.value = '';
      todoInput.focus();
    }

    // Clear all handler
    async function clearAll() {
      if (!todoList.hasChildNodes()) return;
      // Animate each item leaving in sequence
      const items = [...todoList.children];
      for (const item of items) {
        await animateRemove(item);
        item.remove();
      }
      todoInput.focus();
    }

    addBtn.addEventListener('click', addTodo);

    todoInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        addTodo();
      }
    });

    clearBtn.addEventListener('click', clearAll);

  })();
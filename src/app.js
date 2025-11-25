document.addEventListener('DOMContentLoaded', () => {
 const app = document.getElementById('app');

 // Tạo form thêm task
 const form = document.createElement('form');

 const input = document.createElement('input');
 input.type = 'text';
 input.placeholder = 'Nhập công việc mới...';
<<<<<<< HEAD
 input.required = true;

 const prioritySelect = document.createElement('select');
 const options = ['Thấp', 'Trung bình', 'Cao'];
 options.forEach(option => {
 const opt = document.createElement('option');
 opt.value = option.toLowerCase();
 opt.textContent = option;
 prioritySelect.appendChild(opt);
 });
=======
>>>>>>> feature/task-list

 const button = document.createElement('button');
 button.textContent = 'Thêm';

 form.appendChild(input);
 form.appendChild(prioritySelect);
 form.appendChild(button);

<<<<<<< HEAD
=======
 // Tạo danh sách công việc
 const taskList = document.createElement('ul');
 taskList.id = 'task-list';
>>>>>>> feature/task-list
 app.appendChild(form);
 app.appendChild(taskList);

 // Xử lý sự kiện submit form
 form.addEventListener('submit', function(e) {
 e.preventDefault();
 const taskText = input.value.trim();
 if (taskText) {
 addTask(taskText);
 input.value = '';
 }
 });

 function addTask(text) {
 const li = document.createElement('li');
 li.textContent = text;
 taskList.appendChild(li);
 }
});

let employees = [];

// Helper: save/load to localStorage
function saveToStorage() {
  localStorage.setItem('employees', JSON.stringify(employees));
}

function loadFromStorage() {
  const data = localStorage.getItem('employees');
  if (data) {
    employees = JSON.parse(data);
  } else {
    // Sample data (from screenshot)
    employees = [
      { id: generateId(), name: 'Thơ', position: 'Nhân viên', age: 30, email: 'thodq@example.com' },
      { id: generateId(), name: 'Công', position: 'Lãnh đạo', age: 25, email: 'congtd@example.com' }
    ];
    saveToStorage();
  }
}

function generateId() {
  return Date.now() + Math.floor(Math.random() * 1000);
}

function showOverlay() {
  const overlay = document.getElementById('overlay');
  overlay.style.display = 'block';
}

function hideOverlay() {
  const overlay = document.getElementById('overlay');
  overlay.style.display = 'none';
}

function openAddEmployeeModal() {
  document.getElementById('modalTitle').textContent = "Thêm mới nhân viên";
  document.getElementById('employeeForm').reset();
  document.getElementById('employeeId').value = "";
  document.getElementById('employeeModal').style.display = "block";
  showOverlay();
}

function closeModal() {
  document.getElementById('employeeModal').style.display = "none";
  document.getElementById('viewModal').style.display = "none";
  hideOverlay();
}

function saveEmployee(event) {
  event.preventDefault();

  const id = document.getElementById('employeeId').value;
  const name = document.getElementById('name').value.trim();
  const position = document.getElementById('position').value.trim();
  const age = parseInt(document.getElementById('age').value, 10);
  const email = document.getElementById('email').value.trim();

  if (!name || !position || !age || !email) {
    alert('Vui lòng nhập đầy đủ thông tin.');
    return;
  }

  if (id) {
    // Edit
    const index = employees.findIndex(emp => emp.id === parseInt(id, 10));
    if (index !== -1) {
      employees[index] = { id: parseInt(id, 10), name, position, age, email };
    }
  } else {
    // Add
    const newEmployee = { id: generateId(), name, position, age, email };
    employees.push(newEmployee);
  }

  saveToStorage();
  closeModal();
  renderEmployeeTable();
}

function renderEmployeeTable() {
  const tbody = document.getElementById('employeeTable').getElementsByTagName('tbody')[0];
  tbody.innerHTML = '';
  employees.forEach(employee => {
    const row = tbody.insertRow();
    row.innerHTML = `
      <td>${employee.name}</td>
      <td>${employee.position}</td>
      <td>${employee.age}</td>
      <td>${employee.email}</td>
      <td>
        <button class="btn-action btn-view" onclick="viewEmployee(${employee.id})">Xem</button>
        <button class="btn-action btn-edit" onclick="editEmployee(${employee.id})">Sửa</button>
        <button class="btn-action btn-delete" onclick="deleteEmployee(${employee.id})">Xóa</button>
      </td>
    `;
  });
}

function viewEmployee(id) {
  const employee = employees.find(emp => emp.id === id);
  if (employee) {
    document.getElementById('viewName').textContent = employee.name;
    document.getElementById('viewPosition').textContent = employee.position;
    document.getElementById('viewAge').textContent = employee.age;
    document.getElementById('viewEmail').textContent = employee.email;
    document.getElementById('viewModal').style.display = 'block';
    showOverlay();
  }
}

function editEmployee(id) {
  const employee = employees.find(emp => emp.id === id);
  if (employee) {
    document.getElementById('modalTitle').textContent = "Chỉnh sửa nhân viên";
    document.getElementById('employeeId').value = employee.id;
    document.getElementById('name').value = employee.name;
    document.getElementById('position').value = employee.position;
    document.getElementById('age').value = employee.age;
    document.getElementById('email').value = employee.email;
    document.getElementById('employeeModal').style.display = 'block';
    showOverlay();
  }
}

function deleteEmployee(id) {
  const employee = employees.find(emp => emp.id === id);
  if (!employee) return;
  if (confirm(`Bạn có chắc muốn xóa nhân viên "${employee.name}"?`)) {
    employees = employees.filter(emp => emp.id !== id);
    saveToStorage();
    renderEmployeeTable();
  }
}

// Load and render on start
loadFromStorage();
renderEmployeeTable();

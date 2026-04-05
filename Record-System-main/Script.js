// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    // Simple login functionality
    document.getElementById('login-form').addEventListener('submit', function(e) {
        e.preventDefault();
        document.getElementById('login-page').style.display = 'none';
        document.getElementById('dashboard').style.display = 'flex';
    });

    // Navigation between sections
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const sectionId = this.getAttribute('data-section');
            
            // Hide all sections
            document.querySelectorAll('.section').forEach(section => {
                section.classList.remove('active');
            });
            
            // Show selected section
            document.getElementById(sectionId).classList.add('active');
            
            // Update active nav link
            document.querySelectorAll('.nav-link').forEach(navLink => {
                navLink.classList.remove('active');
            });
            this.classList.add('active');
            
            // Update header title
            const titles = {
                'home': 'Dashboard',
                'projects': 'Projects',
                'tasks': 'Tasks',
                'invoices': 'Invoices'
            };
            document.querySelector('.header-title').textContent = titles[sectionId] || 'Dashboard';
        });
    });

    // Toggle forms
    document.getElementById('show-project-form').addEventListener('click', function() {
        document.getElementById('project-form-container').classList.remove('hidden');
        document.getElementById('project-form-container').style.display = 'block';
    });
    
    document.querySelectorAll('#cancel-project-form').forEach(btn => {
        btn.addEventListener('click', function() {
            document.getElementById('project-form-container').classList.add('hidden');
            document.getElementById('project-form-container').style.display = 'none';
        });
    });
    
    document.getElementById('show-task-form').addEventListener('click', function() {
        document.getElementById('task-form-container').classList.remove('hidden');
        document.getElementById('task-form-container').style.display = 'block';
    });
    
    document.querySelectorAll('#cancel-task-form').forEach(btn => {
        btn.addEventListener('click', function() {
            document.getElementById('task-form-container').classList.add('hidden');
            document.getElementById('task-form-container').style.display = 'none';
        });
    });
    
    document.getElementById('show-invoice-form').addEventListener('click', function() {
        document.getElementById('invoice-form-container').classList.remove('hidden');
        document.getElementById('invoice-form-container').style.display = 'block';
    });
    
    document.querySelectorAll('#cancel-invoice-form').forEach(btn => {
        btn.addEventListener('click', function() {
            document.getElementById('invoice-form-container').classList.add('hidden');
            document.getElementById('invoice-form-container').style.display = 'none';
        });
    });

    // Mobile sidebar toggle
    document.getElementById('sidebar-toggle').addEventListener('click', function() {
        document.getElementById('mobile-sidebar').classList.remove('hidden');
        document.getElementById('mobile-sidebar').style.display = 'block';
    });
    
    document.getElementById('close-sidebar').addEventListener('click', function() {
        document.getElementById('mobile-sidebar').classList.add('hidden');
        document.getElementById('mobile-sidebar').style.display = 'none';
    });

    // Logout
    document.querySelectorAll('.logout-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            document.getElementById('login-page').style.display = 'flex';
            document.getElementById('dashboard').style.display = 'none';
        });
    });
    
    // Project form submission
    document.getElementById('add-project-form').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const projectName = document.getElementById('project-name').value;
        const projectClient = document.getElementById('project-client').value;
        const projectPrice = document.getElementById('project-price').value;
        const projectDueDate = document.getElementById('project-due-date').value;
        const projectDetails = document.getElementById('project-details').value;
        
        // Add to table
        const tableBody = document.querySelector('#projects-table .table-body');
        const newRow = document.createElement('tr');
        const projectId = 'project-' + Date.now();
        newRow.id = projectId;
        newRow.innerHTML = `
            <td class="project-name">${projectName}</td>
            <td class="project-client">${projectClient}</td>
            <td class="project-price">$${parseFloat(projectPrice).toFixed(2)}</td>
            <td class="project-due-date">${projectDueDate}</td>
            <td><span class="status-badge status-in-progress">In Progress</span></td>
            <td>
                <button class="btn-secondary edit-project-btn" data-project-id="${projectId}" style="padding: 0.25rem 0.5rem; font-size: 0.75rem;">Edit</button>
                <button class="btn-secondary delete-project-btn" data-project-id="${projectId}" style="padding: 0.25rem 0.5rem; font-size: 0.75rem; background-color: #ef4444; color: white;">Delete</button>
            </td>
        `;
        tableBody.appendChild(newRow);
        
        // Update stats
        const projectCount = parseInt(document.getElementById('project-count').textContent) + 1;
        document.getElementById('project-count').textContent = projectCount;
        const revenueTotal = parseFloat(document.getElementById('revenue-total').textContent.replace('$', '')) + parseFloat(projectPrice);
        document.getElementById('revenue-total').textContent = '$' + revenueTotal.toFixed(2);
        
        // Add to recent projects
        const recentProjects = document.getElementById('recent-projects');
        if (recentProjects.children.length < 3) {
            const newProject = document.createElement('div');
            newProject.className = 'item-row';
            newProject.id = 'recent-' + projectId;
            newProject.innerHTML = `
                <div class="item-info">
                    <h4>${projectName}</h4>
                    <p>${projectClient}</p>
                </div>
                <span class="status-badge status-in-progress">In Progress</span>
            `;
            recentProjects.appendChild(newProject);
        }
        
        // Reset and hide form
        this.reset();
        document.getElementById('project-form-container').classList.add('hidden');
        document.getElementById('project-form-container').style.display = 'none';
        
        // Add event listeners for the new buttons
        addProjectEventListeners();
    });
    
    // Task form submission
    document.getElementById('add-task-form').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const taskTitle = document.getElementById('task-title').value;
        const taskDueDate = document.getElementById('task-due-date').value;
        
        // Add to table
        const tableBody = document.querySelector('#tasks-table .table-body');
        const newRow = document.createElement('tr');
        const taskId = 'task-' + Date.now();
        newRow.id = taskId;
        newRow.innerHTML = `
            <td class="task-title">${taskTitle}</td>
            <td class="task-due-date">${taskDueDate}</td>
            <td><span class="status-badge status-pending">Pending</span></td>
            <td>
                <button class="btn-secondary complete-task-btn" data-task-id="${taskId}" style="padding: 0.25rem 0.5rem; font-size: 0.75rem;">Complete</button>
                <button class="btn-secondary delete-task-btn" data-task-id="${taskId}" style="padding: 0.25rem 0.5rem; font-size: 0.75rem; background-color: #ef4444; color: white;">Delete</button>
            </td>
        `;
        tableBody.appendChild(newRow);
        
        // Update stats
        const taskCount = parseInt(document.getElementById('task-count').textContent) + 1;
        document.getElementById('task-count').textContent = taskCount;
        
        // Add to upcoming tasks
        const upcomingTasks = document.getElementById('upcoming-tasks');
        if (upcomingTasks.children.length < 3) {
            const newTask = document.createElement('div');
            newTask.className = 'item-row';
            newTask.id = 'upcoming-' + taskId;
            newTask.innerHTML = `
                <div class="item-info">
                    <h4>${taskTitle}</h4>
                    <p>Due ${taskDueDate}</p>
                </div>
                <span class="status-badge status-pending">Pending</span>
            `;
            upcomingTasks.appendChild(newTask);
        }
        
        // Reset and hide form
        this.reset();
        document.getElementById('task-form-container').classList.add('hidden');
        document.getElementById('task-form-container').style.display = 'none';
        
        // Add event listeners for the new buttons
        addTaskEventListeners();
    });
    
    // Invoice form submission
    document.getElementById('add-invoice-form').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const invoiceClient = document.getElementById('invoice-client').value;
        const invoiceAmount = document.getElementById('invoice-amount').value;
        const invoiceDueDate = document.getElementById('invoice-due-date').value;
        
        // Add to table
        const tableBody = document.querySelector('#invoices-table .table-body');
        const newRow = document.createElement('tr');
        const invoiceId = 'invoice-' + Date.now();
        newRow.id = invoiceId;
        newRow.innerHTML = `
            <td class="invoice-client">${invoiceClient}</td>
            <td class="invoice-amount">$${parseFloat(invoiceAmount).toFixed(2)}</td>
            <td class="invoice-due-date">${invoiceDueDate}</td>
            <td><span class="status-badge status-pending">Unpaid</span></td>
            <td>
                <button class="btn-secondary mark-paid-btn" data-invoice-id="${invoiceId}" style="padding: 0.25rem 0.5rem; font-size: 0.75rem;">Mark Paid</button>
                <button class="btn-secondary delete-invoice-btn" data-invoice-id="${invoiceId}" style="padding: 0.25rem 0.5rem; font-size: 0.75rem; background-color: #ef4444; color: white;">Delete</button>
            </td>
        `;
        tableBody.appendChild(newRow);
        
        // Update stats
        const invoiceCount = parseInt(document.getElementById('invoice-count').textContent) + 1;
        document.getElementById('invoice-count').textContent = invoiceCount;
        
        // Reset and hide form
        this.reset();
        document.getElementById('invoice-form-container').classList.add('hidden');
        document.getElementById('invoice-form-container').style.display = 'none';
        
        // Add event listeners for the new buttons
        addInvoiceEventListeners();
    });
    
    // View all links functionality
    document.querySelectorAll('.view-all').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const sectionId = this.getAttribute('data-section');
            
            // Hide all sections
            document.querySelectorAll('.section').forEach(section => {
                section.classList.remove('active');
            });
            
            // Show selected section
            document.getElementById(sectionId).classList.add('active');
            
            // Update active nav link
            document.querySelectorAll('.nav-link').forEach(navLink => {
                navLink.classList.remove('active');
            });
            document.querySelector(`.nav-link[data-section="${sectionId}"]`).classList.add('active');
            
            // Update header title
            const titles = {
                'home': 'Dashboard',
                'projects': 'Projects',
                'tasks': 'Tasks',
                'invoices': 'Invoices'
            };
            document.querySelector('.header-title').textContent = titles[sectionId] || 'Dashboard';
        });
    });
    
    // Function to add event listeners for project buttons
    function addProjectEventListeners() {
        // Edit project button
        document.querySelectorAll('.edit-project-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const projectId = this.getAttribute('data-project-id');
                const projectRow = document.getElementById(projectId);
                
                if (!projectRow) return;
                
                // Get current project data
                const projectName = projectRow.querySelector('.project-name').textContent;
                const projectClient = projectRow.querySelector('.project-client').textContent;
                const projectPrice = projectRow.querySelector('.project-price').textContent.replace('$', '');
                const projectDueDate = projectRow.querySelector('.project-due-date').textContent;
                
                // Show the project form with current data
                document.getElementById('project-form-container').classList.remove('hidden');
                document.getElementById('project-form-container').style.display = 'block';
                
                // Fill the form with current data
                document.getElementById('project-name').value = projectName;
                document.getElementById('project-client').value = projectClient;
                document.getElementById('project-price').value = projectPrice;
                document.getElementById('project-due-date').value = projectDueDate;
                
                // Change the form submit button text
                const submitBtn = document.querySelector('#add-project-form button[type="submit"]');
                submitBtn.textContent = 'Update Project';
                
                // Remove the original submit event listener
                const form = document.getElementById('add-project-form');
                const newSubmitHandler = function(e) {
                    e.preventDefault();
                    
                    // Get updated values
                    const updatedName = document.getElementById('project-name').value;
                    const updatedClient = document.getElementById('project-client').value;
                    const updatedPrice = document.getElementById('project-price').value;
                    const updatedDueDate = document.getElementById('project-due-date').value;
                    
                    // Update the table row
                    projectRow.querySelector('.project-name').textContent = updatedName;
                    projectRow.querySelector('.project-client').textContent = updatedClient;
                    projectRow.querySelector('.project-price').textContent = '$' + parseFloat(updatedPrice).toFixed(2);
                    projectRow.querySelector('.project-due-date').textContent = updatedDueDate;
                    
                    // Update recent projects if exists
                    const recentProject = document.getElementById('recent-' + projectId);
                    if (recentProject) {
                        recentProject.querySelector('h4').textContent = updatedName;
                        recentProject.querySelector('p').textContent = updatedClient;
                    }
                    
                    // Reset form and hide it
                    form.reset();
                    document.getElementById('project-form-container').classList.add('hidden');
                    document.getElementById('project-form-container').style.display = 'none';
                    
                    // Restore original button text and event listener
                    submitBtn.textContent = 'Add Project';
                    form.removeEventListener('submit', newSubmitHandler);
                    form.addEventListener('submit', handleProjectFormSubmit);
                };
                
                // Store original handler to restore later
                const handleProjectFormSubmit = function(e) {
                    e.preventDefault();
                    // This is the original form submission code
                    const projectName = document.getElementById('project-name').value;
                    const projectClient = document.getElementById('project-client').value;
                    const projectPrice = document.getElementById('project-price').value;
                    const projectDueDate = document.getElementById('project-due-date').value;
                    const projectDetails = document.getElementById('project-details').value;
                    
                    // Add to table
                    const tableBody = document.querySelector('#projects-table .table-body');
                    const newRow = document.createElement('tr');
                    const projectId = 'project-' + Date.now();
                    newRow.id = projectId;
                    newRow.innerHTML = `
                        <td class="project-name">${projectName}</td>
                        <td class="project-client">${projectClient}</td>
                        <td class="project-price">$${parseFloat(projectPrice).toFixed(2)}</td>
                        <td class="project-due-date">${projectDueDate}</td>
                        <td><span class="status-badge status-in-progress">In Progress</span></td>
                        <td>
                            <button class="btn-secondary edit-project-btn" data-project-id="${projectId}" style="padding: 0.25rem 0.5rem; font-size: 0.75rem;">Edit</button>
                            <button class="btn-secondary delete-project-btn" data-project-id="${projectId}" style="padding: 0.25rem 0.5rem; font-size: 0.75rem; background-color: #ef4444; color: white;">Delete</button>
                        </td>
                    `;
                    tableBody.appendChild(newRow);
                    
                    // Update stats
                    const projectCount = parseInt(document.getElementById('project-count').textContent) + 1;
                    document.getElementById('project-count').textContent = projectCount;
                    const revenueTotal = parseFloat(document.getElementById('revenue-total').textContent.replace('$', '')) + parseFloat(projectPrice);
                    document.getElementById('revenue-total').textContent = '$' + revenueTotal.toFixed(2);
                    
                    // Add to recent projects
                    const recentProjects = document.getElementById('recent-projects');
                    if (recentProjects.children.length < 3) {
                        const newProject = document.createElement('div');
                        newProject.className = 'item-row';
                        newProject.id = 'recent-' + projectId;
                        newProject.innerHTML = `
                            <div class="item-info">
                                <h4>${projectName}</h4>
                                <p>${projectClient}</p>
                            </div>
                            <span class="status-badge status-in-progress">In Progress</span>
                        `;
                        recentProjects.appendChild(newProject);
                    }
                    
                    // Reset and hide form
                    this.reset();
                    document.getElementById('project-form-container').classList.add('hidden');
                    document.getElementById('project-form-container').style.display = 'none';
                    
                    // Add event listeners for the new buttons
                    addProjectEventListeners();
                };
                
                // Remove original listener and add new one
                form.removeEventListener('submit', handleProjectFormSubmit);
                form.addEventListener('submit', newSubmitHandler);
            });
        });
        
        // Delete project button
        document.querySelectorAll('.delete-project-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                if (confirm('Are you sure you want to delete this project?')) {
                    const projectId = this.getAttribute('data-project-id');
                    const projectRow = document.getElementById(projectId);
                    
                    if (!projectRow) return;
                    
                    // Get project price to update stats
                    const projectPrice = parseFloat(projectRow.querySelector('.project-price').textContent.replace('$', ''));
                    
                    // Remove from table
                    projectRow.remove();
                    
                    // Remove from recent projects if exists
                    const recentProject = document.getElementById('recent-' + projectId);
                    if (recentProject) {
                        recentProject.remove();
                    }
                    
                    // Update stats
                    const projectCount = parseInt(document.getElementById('project-count').textContent) - 1;
                    document.getElementById('project-count').textContent = projectCount;
                    const revenueTotal = parseFloat(document.getElementById('revenue-total').textContent.replace('$', '')) - projectPrice;
                    document.getElementById('revenue-total').textContent = '$' + Math.max(0, revenueTotal).toFixed(2);
                }
            });
        });
    }
    
    // Function to add event listeners for task buttons
    function addTaskEventListeners() {
        // Complete task button
        document.querySelectorAll('.complete-task-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const taskId = this.getAttribute('data-task-id');
                const taskRow = document.getElementById(taskId);
                
                if (!taskRow) return;
                
                // Update status
                const statusBadge = taskRow.querySelector('.status-badge');
                statusBadge.textContent = 'Completed';
                statusBadge.className = 'status-badge status-completed';
                statusBadge.style.backgroundColor = '#dcfce7';
                statusBadge.style.color = '#16a34a';
                
                // Update in upcoming tasks if exists
                const upcomingTask = document.getElementById('upcoming-' + taskId);
                if (upcomingTask) {
                    const upcomingStatus = upcomingTask.querySelector('.status-badge');
                    upcomingStatus.textContent = 'Completed';
                    upcomingStatus.className = 'status-badge status-completed';
                    upcomingStatus.style.backgroundColor = '#dcfce7';
                    upcomingStatus.style.color = '#16a34a';
                }
                
                // Update task count (optional - you might want to move completed tasks to a different section)
                // const taskCount = parseInt(document.getElementById('task-count').textContent) - 1;
                // document.getElementById('task-count').textContent = taskCount;
            });
        });
        
        // Delete task button
        document.querySelectorAll('.delete-task-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                if (confirm('Are you sure you want to delete this task?')) {
                    const taskId = this.getAttribute('data-task-id');
                    const taskRow = document.getElementById(taskId);
                    
                    if (!taskRow) return;
                    
                    // Remove from table
                    taskRow.remove();
                    
                    // Remove from upcoming tasks if exists
                    const upcomingTask = document.getElementById('upcoming-' + taskId);
                    if (upcomingTask) {
                        upcomingTask.remove();
                    }
                    
                    // Update stats
                    const taskCount = parseInt(document.getElementById('task-count').textContent) - 1;
                    document.getElementById('task-count').textContent = Math.max(0, taskCount);
                }
            });
        });
    }
    
    // Function to add event listeners for invoice buttons
    function addInvoiceEventListeners() {
        // Mark paid button
        document.querySelectorAll('.mark-paid-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const invoiceId = this.getAttribute('data-invoice-id');
                const invoiceRow = document.getElementById(invoiceId);
                
                if (!invoiceRow) return;
                
                // Update status
                const statusBadge = invoiceRow.querySelector('.status-badge');
                statusBadge.textContent = 'Paid';
                statusBadge.className = 'status-badge status-paid';
                statusBadge.style.backgroundColor = '#dcfce7';
                statusBadge.style.color = '#16a34a';
                
                // You could also update a "total paid" statistic if you had one
            });
        });
        
        // Delete invoice button
        document.querySelectorAll('.delete-invoice-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                if (confirm('Are you sure you want to delete this invoice?')) {
                    const invoiceId = this.getAttribute('data-invoice-id');
                    const invoiceRow = document.getElementById(invoiceId);
                    
                    if (!invoiceRow) return;
                    
                    // Get invoice amount to update stats
                    const invoiceAmount = parseFloat(invoiceRow.querySelector('.invoice-amount').textContent.replace('$', ''));
                    
                    // Remove from table
                    invoiceRow.remove();
                    
                    // Update stats
                    const invoiceCount = parseInt(document.getElementById('invoice-count').textContent) - 1;
                    document.getElementById('invoice-count').textContent = Math.max(0, invoiceCount);
                }
            });
        });
    }
    
    // Initialize event listeners for any existing buttons
    addProjectEventListeners();
    addTaskEventListeners();
    addInvoiceEventListeners();
});
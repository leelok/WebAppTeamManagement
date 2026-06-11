package com.taskmanager.service;

import com.taskmanager.entity.Task;
import com.taskmanager.entity.Project;
import com.taskmanager.entity.User;
import com.taskmanager.repository.TaskRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class TaskService {

    private final TaskRepository taskRepository;

    public Task createTask(String title, String description, Project project, 
                          LocalDate dueDate, User assignedUser) {
        Task task = new Task();
        task.setTitle(title);
        task.setDescription(description);
        task.setProject(project);
        task.setDueDate(dueDate);
        task.setAssignedUser(assignedUser);
        task.setStatus(Task.TaskStatus.TO_DO);
        task.setCreatedAt(LocalDateTime.now());
        task.setUpdatedAt(LocalDateTime.now());
        task.setIsOverdue(isTaskOverdue(dueDate));
        return taskRepository.save(task);
    }

    public Optional<Task> getTaskById(Long id) {
        return taskRepository.findById(id);
    }

    public List<Task> getTasksByProject(Project project) {
        return taskRepository.findByProject(project);
    }

    public List<Task> getTasksByAssignedUser(User user) {
        return taskRepository.findByAssignedUser(user);
    }

    public List<Task> getOverdueTasks() {
        return taskRepository.findByIsOverdueTrue();
    }

    public List<Task> getAllTasks() {
        return taskRepository.findAll();
    }

    public Task updateTask(Long id, String title, String description, 
                          Task.TaskStatus status, LocalDate dueDate, User assignedUser) {
        return taskRepository.findById(id).map(task -> {
            task.setTitle(title);
            task.setDescription(description);
            task.setStatus(status);
            task.setDueDate(dueDate);
            task.setAssignedUser(assignedUser);
            task.setIsOverdue(isTaskOverdue(dueDate));
            task.setUpdatedAt(LocalDateTime.now());
            return taskRepository.save(task);
        }).orElseThrow(() -> new RuntimeException("Task not found"));
    }

    public Task updateTaskStatus(Long id, Task.TaskStatus status) {
        return taskRepository.findById(id).map(task -> {
            task.setStatus(status);
            task.setUpdatedAt(LocalDateTime.now());
            return taskRepository.save(task);
        }).orElseThrow(() -> new RuntimeException("Task not found"));
    }

    public void deleteTask(Long id) {
        taskRepository.deleteById(id);
    }

    private boolean isTaskOverdue(LocalDate dueDate) {
        return dueDate.isBefore(LocalDate.now());
    }
}

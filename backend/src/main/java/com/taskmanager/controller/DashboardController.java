package com.taskmanager.controller;

import com.taskmanager.entity.Task;
import com.taskmanager.service.TaskService;
import com.taskmanager.service.ProjectService;
import com.taskmanager.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/dashboard")
@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true")
@RequiredArgsConstructor
public class DashboardController {

    private final TaskService taskService;
    private final ProjectService projectService;
    private final UserService userService;

    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> getDashboardStats() {
        Map<String, Object> stats = new HashMap<>();
        
        // Overall statistics
        List<Task> allTasks = taskService.getAllTasks();
        long completedTasks = allTasks.stream()
            .filter(t -> t.getStatus() == Task.TaskStatus.DONE)
            .count();
        
        List<Task> overdueTasks = taskService.getOverdueTasks();
        
        stats.put("totalTasks", allTasks.size());
        stats.put("completedTasks", completedTasks);
        stats.put("totalProjects", projectService.getAllProjects().size());
        stats.put("totalUsers", userService.getAllUsers().size());
        stats.put("overdueTasks", overdueTasks.size());
        stats.put("tasksInProgress", allTasks.stream()
            .filter(t -> t.getStatus() == Task.TaskStatus.IN_PROGRESS)
            .count());
        stats.put("tasksToDo", allTasks.stream()
            .filter(t -> t.getStatus() == Task.TaskStatus.TO_DO)
            .count());
        
        return ResponseEntity.ok(stats);
    }

    @GetMapping("/overdue-tasks")
    public ResponseEntity<List<Task>> getOverdueTasks() {
        return ResponseEntity.ok(taskService.getOverdueTasks());
    }

    @GetMapping("/completed-tasks")
    public ResponseEntity<List<Task>> getCompletedTasks() {
        List<Task> allTasks = taskService.getAllTasks();
        return ResponseEntity.ok(allTasks.stream()
            .filter(t -> t.getStatus() == Task.TaskStatus.DONE)
            .toList());
    }
}

package com.taskmanager.controller;

import com.taskmanager.entity.Project;
import com.taskmanager.entity.User;
import com.taskmanager.service.ProjectService;
import com.taskmanager.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/projects")
@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true")
@RequiredArgsConstructor
public class ProjectController {

    private final ProjectService projectService;
    private final UserService userService;

    @PostMapping
    public ResponseEntity<?> createProject(@RequestBody Map<String, Object> request) {
        try {
            Long ownerId = Long.parseLong(request.get("ownerId").toString());
            User owner = userService.getUserById(ownerId)
                .orElseThrow(() -> new RuntimeException("Owner not found"));
            
            Project project = projectService.createProject(
                (String) request.get("name"),
                (String) request.get("description"),
                owner
            );
            return ResponseEntity.status(HttpStatus.CREATED).body(project);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                .body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getProjectById(@PathVariable Long id) {
        Optional<Project> project = projectService.getProjectById(id);
        if (project.isPresent()) {
            return ResponseEntity.ok(project.get());
        } else {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("error", "Project not found"));
        }
    }

    @GetMapping
    public ResponseEntity<List<Project>> getAllProjects() {
        return ResponseEntity.ok(projectService.getAllProjects());
    }

    @GetMapping("/owner/{ownerId}")
    public ResponseEntity<?> getProjectsByOwner(@PathVariable Long ownerId) {
        try {
            User owner = userService.getUserById(ownerId)
                .orElseThrow(() -> new RuntimeException("Owner not found"));
            return ResponseEntity.ok(projectService.getProjectsByOwner(owner));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                .body(Map.of("error", e.getMessage()));
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateProject(@PathVariable Long id, @RequestBody Map<String, Object> request) {
        try {
            Project updatedProject = projectService.updateProject(
                id,
                (String) request.get("name"),
                (String) request.get("description")
            );
            return ResponseEntity.ok(updatedProject);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                .body(Map.of("error", e.getMessage()));
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteProject(@PathVariable Long id) {
        projectService.deleteProject(id);
        return ResponseEntity.ok(Map.of("message", "Project deleted successfully"));
    }
}

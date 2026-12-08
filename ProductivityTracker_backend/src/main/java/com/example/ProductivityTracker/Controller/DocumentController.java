package com.example.ProductivityTracker.Controller;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.util.List;

import org.springframework.core.io.ByteArrayResource;
import org.springframework.http.ContentDisposition;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import com.example.ProductivityTracker.Entity.Document;
import com.example.ProductivityTracker.Repository.DocumentRepository;
import com.example.ProductivityTracker.Repository.DocumentSummary;

@RestController
@RequestMapping("/api/documents")
@CrossOrigin(origins = {
        "http://localhost:5173",
        "https://protectivity-tracker.vercel.app",
        "https://protectivity-tracker-git-main-jamalveves-projects.vercel.app",
        "https://protectivity-tracker-kzkdz7w7e-jamalveves-projects.vercel.app",
        "https://protectivity-tracker-4as2uy9g0-jamalveves-projects.vercel.app"
}, allowedHeaders = "*", methods = {
        RequestMethod.GET,
        RequestMethod.POST,
        RequestMethod.PUT,
        RequestMethod.DELETE,
        RequestMethod.OPTIONS
})
public class DocumentController {

    private final DocumentRepository documentRepository;

    public DocumentController(DocumentRepository documentRepository) {
        this.documentRepository = documentRepository;
    }

    // List documents without returning their binary contents
    @GetMapping
    public List<DocumentSummary> getAllDocuments() {
        return documentRepository.findAllSummaries();
    }

    // Create a text document
    @PostMapping("/text")
    public DocumentResponse createTextDocument(
            @RequestBody DocumentRequest request) {

        if (request.getName() == null || request.getName().isBlank()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Document name is required");
        }

        Document document = new Document();
        document.setName(request.getName().trim());
        document.setType("TEXT");
        document.setContentType("text/plain; charset=UTF-8");
        document.setFileData(
                (request.getContent() == null ? "" : request.getContent())
                        .getBytes(StandardCharsets.UTF_8));

        return toResponse(documentRepository.save(document));
    }

    // Upload a file
    @PostMapping("/upload")
    public DocumentResponse uploadDocument(
            @RequestParam("file") MultipartFile file,
            @RequestParam(value = "name", required = false) String name)
            throws IOException {

        if (file.isEmpty()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Please select a file");
        }

        if (file.getSize() > 10 * 1024 * 1024) {
            throw new ResponseStatusException(
                    HttpStatus.PAYLOAD_TOO_LARGE,
                    "Maximum file size is 10 MB");
        }

        String fileName = name == null || name.isBlank()
                ? file.getOriginalFilename()
                : name.trim();

        if (fileName == null || fileName.isBlank()) {
            fileName = "Untitled document";
        }

        Document document = new Document();
        document.setName(fileName);
        document.setType("FILE");
        document.setContentType(
                file.getContentType() == null
                        ? "application/octet-stream"
                        : file.getContentType());
        document.setFileData(file.getBytes());

        return toResponse(documentRepository.save(document));
    }

    // Update document name and text content
    @PutMapping("/{id}")
    public DocumentResponse updateDocument(
            @PathVariable Long id,
            @RequestBody DocumentRequest request) {

        Document document = findDocument(id);

        if (request.getName() != null
                && !request.getName().isBlank()) {
            document.setName(request.getName().trim());
        }

        // Only replace file data when content is supplied.
        if (request.getContent() != null) {
            document.setType("TEXT");
            document.setContentType("text/plain; charset=UTF-8");
            document.setFileData(
                    request.getContent().getBytes(StandardCharsets.UTF_8));
        }

        return toResponse(documentRepository.save(document));
    }

    // Get text content for editing
    @GetMapping("/{id}/content")
    public String getDocumentContent(@PathVariable Long id) {
        Document document = findDocument(id);
        if (document.getFileData() == null) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND, "Document content is empty");
        }

        if (!"TEXT".equals(document.getType())) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "This document is an uploaded file");
        }

        return new String(
                document.getFileData(), StandardCharsets.UTF_8);
    }

    // Download document
    @GetMapping("/{id}/download")
    public ResponseEntity<ByteArrayResource> downloadDocument(
            @PathVariable Long id) {

        Document document = findDocument(id);
        // Check whether file data exists
        if (document.getFileData() == null) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND, "Document file is empty");
        }

        ByteArrayResource resource = new ByteArrayResource(document.getFileData());

        String safeName = document.getName()
                .replace("\"", "")
                .replace("\r", "")
                .replace("\n", "");

        return ResponseEntity.ok()
                .contentType(MediaType.parseMediaType(
                        document.getContentType() == null
                                ? "application/octet-stream"
                                : document.getContentType()))
                .header(
                        HttpHeaders.CONTENT_DISPOSITION,
                        ContentDisposition.attachment()
                                .filename(safeName)
                                .build()
                                .toString())
                .contentLength(document.getFileData().length)
                .body(resource);
    }

    // Delete document
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteDocument(@PathVariable Long id) {
        Document document = findDocument(id);
        documentRepository.delete(document);
        return ResponseEntity.noContent().build();
    }

    private Document findDocument(Long id) {
        return documentRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Document not found"));
    }

    private DocumentResponse toResponse(Document document) {
        return new DocumentResponse(
                document.getId(),
                document.getName(),
                document.getType(),
                document.getContentType(),
                document.getCreatedAt());
    }

    public static class DocumentRequest {
        private String name;
        private String content;

        public String getName() {
            return name;
        }

        public void setName(String name) {
            this.name = name;
        }

        public String getContent() {
            return content;
        }

        public void setContent(String content) {
            this.content = content;
        }
    }

    public static class DocumentResponse {
        private Long id;
        private String name;
        private String type;
        private String contentType;
        private java.time.LocalDateTime createdAt;

        public DocumentResponse(
                Long id,
                String name,
                String type,
                String contentType,
                java.time.LocalDateTime createdAt) {
            this.id = id;
            this.name = name;
            this.type = type;
            this.contentType = contentType;
            this.createdAt = createdAt;
        }

        public Long getId() {
            return id;
        }

        public String getName() {
            return name;
        }

        public String getType() {
            return type;
        }

        public String getContentType() {
            return contentType;
        }

        public java.time.LocalDateTime getCreatedAt() {
            return createdAt;
        }
    }
}

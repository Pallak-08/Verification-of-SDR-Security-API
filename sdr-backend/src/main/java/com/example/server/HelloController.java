package com.example.server;

import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.List;

@RestController
@RequestMapping("/")
@CrossOrigin(origins = "*")   // allow frontend requests
public class HelloController {

    private final VerificationService verificationService;
    private final VerificationLogRepository logRepository;

    public HelloController(VerificationService verificationService,
                           VerificationLogRepository logRepository) {
        this.verificationService = verificationService;
        this.logRepository = logRepository;
    }

    // ✅ ROOT endpoint (fixes Whitelabel page)
    @GetMapping("/")
    public String home() {
        return "Backend is running 🚀";
    }

    // ✅ VERIFY API
    @GetMapping("/verify")
    public Map<String, String> verify(
            @RequestParam String deviceId,
            @RequestParam String apiKey) {

        return verificationService.verifyDevice(deviceId, apiKey);
    }

    // ✅ LOGS API
    @GetMapping("/logs")
    public List<VerificationLog> getLogs() {
        return logRepository.findAll();
    }
}
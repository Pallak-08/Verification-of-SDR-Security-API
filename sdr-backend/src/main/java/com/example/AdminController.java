package com.example.server;

import org.springframework.web.bind.annotation.*;
import java.util.*;
import java.io.*;

@RestController
@RequestMapping("/admin")
@CrossOrigin(origins = "*")
public class AdminController {

    private static final String FILE_PATH = "devices.properties";

    // LOGIN
    @PostMapping("/login")
    public Map<String, String> login(@RequestBody Map<String, String> req) {
        if ("admin".equals(req.get("username")) &&
            "12345".equals(req.get("password"))) {
            return Map.of("status", "SUCCESS");
        }
        return Map.of("status", "FAIL");
    }

    // ADD DEVICE (SAVE TO FILE)
    @PostMapping("/add-device")
    public Map<String, String> addDevice(@RequestBody Map<String, String> req) {

        try {
            File file = new File(FILE_PATH);
            file.createNewFile();

            Properties props = new Properties();

            FileInputStream fis = new FileInputStream(file);
            props.load(fis);
            fis.close();

            props.setProperty(req.get("deviceId"), req.get("apiKey"));

            FileOutputStream fos = new FileOutputStream(file);
            props.store(fos, null);
            fos.close();

        } catch (Exception e) {
            e.printStackTrace();
        }

        return Map.of("status", "ADDED");
    }

    // GET DEVICES
    @GetMapping("/devices")
    public Map<String, String> getDevices() {

        Map<String, String> result = new HashMap<>();

        try {
            File file = new File(FILE_PATH);
            if (!file.exists()) return result;

            Properties props = new Properties();
            FileInputStream fis = new FileInputStream(file);
            props.load(fis);

            for (String key : props.stringPropertyNames()) {
                result.put(key, props.getProperty(key));
            }

        } catch (Exception e) {
            e.printStackTrace();
        }

        return result;
    }
}
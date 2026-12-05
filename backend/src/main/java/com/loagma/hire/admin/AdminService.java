package com.loagma.hire.admin;

import com.loagma.hire.admin.repository.AdminRepository;
import com.loagma.hire.common.exception.ResourceNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/** Resolves the single seeded admin used by this unauthenticated take-home MVP. */
@Service
@Transactional(readOnly = true)
public class AdminService {

    public static final String DEMO_ADMIN_EMAIL = "demo-admin@loagma.example";

    private final AdminRepository adminRepository;

    public AdminService(AdminRepository adminRepository) {
        this.adminRepository = adminRepository;
    }

    public Admin getDemoAdmin() {
        return adminRepository.findByEmailIgnoreCase(DEMO_ADMIN_EMAIL)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Demo administrator is missing. Verify V2 seed migration."));
    }
}

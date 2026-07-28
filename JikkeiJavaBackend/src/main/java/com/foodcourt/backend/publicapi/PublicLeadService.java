package com.foodcourt.backend.publicapi;

import org.springframework.jdbc.core.namedparam.NamedParameterJdbcTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Map;
import java.util.UUID;

@Service
public class PublicLeadService {

    private final NamedParameterJdbcTemplate jdbc;

    public PublicLeadService(NamedParameterJdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    @Transactional
    public void submitContact(PublicLeadRequest.Contact request) {
        jdbc.update("""
            insert into contact_leads (id, full_name, email, phone, request_type, message, source_url, campaign_source, status)
            values (:id, :fullName, :email, :phone, :requestType, :message, :sourceUrl, :campaignSource, 'new')
            """, Map.of(
                "id", UUID.randomUUID().toString(),
                "fullName", request.fullName().trim(),
                "email", optional(request.email()),
                "phone", optional(request.phone()),
                "requestType", defaultValue(request.requestType(), "GENERAL"),
                "message", request.message().trim(),
                "sourceUrl", optional(request.sourceUrl()),
                "campaignSource", optional(request.campaignSource())
            ));
    }

    @Transactional
    public void submitCatering(PublicLeadRequest.Catering request) {
        jdbc.update("""
            insert into catering_requests (id, organization_name, contact_name, email, phone, request_type, expected_date, guest_count, fnb_required, message, status)
            values (:id, :orgName, :contactName, :email, :phone, :requestType, :expectedDate, :guestCount, :fnbRequired, :message, 'new')
            """, Map.of(
                "id", UUID.randomUUID().toString(),
                "orgName", request.organizationName().trim(),
                "contactName", request.contactName().trim(),
                "email", optional(request.email()),
                "phone", request.phone().trim(),
                "requestType", defaultValue(request.requestType(), "CATERING"),
                "expectedDate", optional(request.expectedDate()),
                "guestCount", request.guestCount() == null ? 10 : request.guestCount(),
                "fnbRequired", request.fnbRequired() == null || request.fnbRequired() ? 1 : 0,
                "message", optional(request.message())
            ));
    }

    @Transactional
    public void submitApplication(PublicLeadRequest.JobApplication request) {
        jdbc.update("""
            insert into job_applications (id, job_post_id, full_name, email, phone, cv_url, cover_note, status)
            values (:id, :jobPostId, :fullName, :email, :phone, :cvUrl, :coverNote, 'new')
            """, Map.of(
                "id", UUID.randomUUID().toString(),
                "jobPostId", optional(request.jobPostId()),
                "fullName", request.fullName().trim(),
                "email", request.email().trim(),
                "phone", optional(request.phone()),
                "cvUrl", optional(request.cvUrl()),
                "coverNote", optional(request.coverNote())
            ));
    }

    private String optional(String val) {
        return val == null || val.isBlank() ? null : val.trim();
    }
    private String defaultValue(String val, String fallback) {
        String clean = optional(val);
        return clean == null ? fallback : clean;
    }
}

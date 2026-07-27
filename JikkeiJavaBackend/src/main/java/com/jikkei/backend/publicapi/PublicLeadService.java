package com.jikkei.backend.publicapi;

import org.springframework.jdbc.core.namedparam.MapSqlParameterSource;
import org.springframework.jdbc.core.namedparam.NamedParameterJdbcTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@Service
public class PublicLeadService {

    private final NamedParameterJdbcTemplate jdbc;

    public PublicLeadService(NamedParameterJdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    @Transactional
    public UUID createContactLead(PublicLeadRequest.Contact request) {
        return jdbc.queryForObject("""
            insert into contact_leads (full_name, email, phone, request_type, message, source_url, campaign_source)
            values (:fullName, :email, :phone, :requestType, :message, :sourceUrl, :campaignSource)
            returning id
            """, new MapSqlParameterSource()
                .addValue("fullName", required(request.fullName()))
                .addValue("email", optional(request.email()))
                .addValue("phone", optional(request.phone()))
                .addValue("requestType", defaultValue(request.requestType(), "general"))
                .addValue("message", required(request.message()))
                .addValue("sourceUrl", optional(request.sourceUrl()))
                .addValue("campaignSource", optional(request.campaignSource())), UUID.class);
    }

    @Transactional
    public UUID createB2bQuoteRequest(PublicLeadRequest.B2b request) {
        return jdbc.queryForObject("""
            insert into b2b_quote_requests
                (organization_name, contact_name, email, phone, request_type, expected_date, guest_count, fnb_required, message)
            values
                (:organizationName, :contactName, :email, :phone, :requestType, :expectedDate, :guestCount, :fnbRequired, :message)
            returning id
            """, new MapSqlParameterSource()
                .addValue("organizationName", required(request.organizationName()))
                .addValue("contactName", required(request.contactName()))
                .addValue("email", optional(request.email()))
                .addValue("phone", required(request.phone()))
                .addValue("requestType", defaultValue(request.requestType(), "group_visit"))
                .addValue("expectedDate", request.expectedDate())
                .addValue("guestCount", request.guestCount())
                .addValue("fnbRequired", Boolean.TRUE.equals(request.fnbRequired()))
                .addValue("message", optional(request.message())), UUID.class);
    }

    @Transactional
    public UUID createJobApplication(PublicLeadRequest.JobApplication request) {
        return jdbc.queryForObject("""
            insert into job_applications (job_post_id, full_name, email, phone, cv_asset_id, cv_url, cover_note)
            values (:jobPostId, :fullName, :email, :phone, :cvAssetId, :cvUrl, :coverNote)
            returning id
            """, new MapSqlParameterSource()
                .addValue("jobPostId", request.jobPostId())
                .addValue("fullName", required(request.fullName()))
                .addValue("email", required(request.email()))
                .addValue("phone", optional(request.phone()))
                .addValue("cvAssetId", request.cvAssetId())
                .addValue("cvUrl", optional(request.cvUrl()))
                .addValue("coverNote", optional(request.coverNote())), UUID.class);
    }

    private String required(String value) {
        return value.trim();
    }

    private String optional(String value) {
        if (value == null || value.isBlank()) {
            return null;
        }
        return value.trim();
    }

    private String defaultValue(String value, String fallback) {
        String cleaned = optional(value);
        return cleaned == null ? fallback : cleaned;
    }
}

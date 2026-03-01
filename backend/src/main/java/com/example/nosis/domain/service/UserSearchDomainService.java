package com.example.nosis.domain.service;

public class UserSearchDomainService {

    public static final int DEFAULT_PAGE_SIZE = 10;
    public static final int MAX_PAGE_SIZE = 50;

    public String normalizeNameKeyword(String rawName) {
        if (rawName == null) {
            return "";
        }
        return rawName.trim();
    }

    public int sanitizePage(int page) {
        return Math.max(page, 0);
    }

    public int sanitizeSize(int size) {
        if (size <= 0) {
            return DEFAULT_PAGE_SIZE;
        }
        return Math.min(size, MAX_PAGE_SIZE);
    }

    public int calculateTotalPages(long totalElements, int size) {
        if (totalElements <= 0) {
            return 0;
        }
        return (int) Math.ceil((double) totalElements / size);
    }
}

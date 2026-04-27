package com.epw.activities.service;

import java.util.List;

import com.epw.activities.dto.CreateCustomerRequest;
import com.epw.activities.dto.CustomerResponse;
import com.epw.activities.dto.UpdateCustomerRequest;

public interface CustomerService {
    List<CustomerResponse> list();
    CustomerResponse create(CreateCustomerRequest request);
    CustomerResponse update(Long id, UpdateCustomerRequest request);
    void delete(Long id);
}

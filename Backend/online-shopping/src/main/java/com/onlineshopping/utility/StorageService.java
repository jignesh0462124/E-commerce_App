package com.onlineshopping.utility;

import org.springframework.web.multipart.MultipartFile;

public interface StorageService {
	
	String uploadFile(MultipartFile file);
	String load(String fileName);
	void delete(String fileName);
	
}

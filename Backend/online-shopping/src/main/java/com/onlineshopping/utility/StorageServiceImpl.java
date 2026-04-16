package com.onlineshopping.utility;

import java.io.IOException;
import java.util.UUID;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.multipart.MultipartFile;
import okhttp3.MediaType;
import okhttp3.OkHttpClient;
import okhttp3.Request;
import okhttp3.RequestBody;
import okhttp3.Response;

@Component
public class StorageServiceImpl implements StorageService {
	
	@Value("${supabase.url}")
	private String supabaseUrl;
	
	@Value("${supabase.api.key}")
	private String supabaseApiKey;
	
	@Value("${supabase.storage.bucket}")
	private String bucketName;
	
	private final OkHttpClient client = new OkHttpClient();
	
	@Override
	public String store(MultipartFile file) {
		try {
			String ext = file.getOriginalFilename()
					.substring(file.getOriginalFilename().lastIndexOf("."));
			String fileName = UUID.randomUUID().toString().replaceAll("-", "") + ext;
			
			String url = supabaseUrl + "/storage/v1/object/" + bucketName + "/" + fileName;
			
			RequestBody body = RequestBody.create(
					file.getBytes(),
					MediaType.parse(file.getContentType())
			);
			
			Request request = new Request.Builder()
					.url(url)
					.addHeader("Authorization", "Bearer " + supabaseApiKey)
					.addHeader("apikey", supabaseApiKey)
					.put(body)
					.build();
			
			Response response = client.newCall(request).execute();
			
			if (response.isSuccessful()) {
				return supabaseUrl + "/storage/v1/object/public/" + bucketName + "/" + fileName;
			} else {
				System.out.println("Upload failed: " + response.code() + " " + response.message());
			}
		} catch (IOException e) {
			e.printStackTrace();
		}
		return null;
	}
	
	@Override
	public String load(String fileName) {
		return supabaseUrl + "/storage/v1/object/public/" + bucketName + "/" + fileName;
	}
	
	@Override
	public void delete(String fileName) {
		try {
			String url = supabaseUrl + "/storage/v1/object/" + bucketName + "/" + fileName;
			
			Request request = new Request.Builder()
					.url(url)
					.addHeader("Authorization", "Bearer " + supabaseApiKey)
					.addHeader("apikey", supabaseApiKey)
					.delete()
					.build();
			
			client.newCall(request).execute();
		} catch (IOException e) {
			e.printStackTrace();
		}
	}
	
	@Override
	public String uploadFile(MultipartFile file) {
		return store(file);
	}
}
output "bucket_name" {
  value = aws_s3_bucket.upload_bucket.bucket
}

output "sns_topic_arn" {
  value = aws_sns_topic.notification_topic.arn
}

output "lambda_name" {
  value = aws_lambda_function.file_processor.function_name
}
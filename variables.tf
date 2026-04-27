variable "aws_region" {
  description = "Région AWS"
  type        = string
}

variable "bucket_name" {
  description = "Nom du bucket S3"
  type        = string
}

variable "email" {
  description = "Email qui recevra la notification"
  type        = string
}
variable "required_services" {
  default = [
    "run.googleapis.com",
    "cloudresourcemanager.googleapis.com",
    "domains.googleapis.com",
    "iam.googleapis.com",
    "artifactregistry.googleapis.com"
  ]
}

variable "project_id" {
  default = "el-dringo-brannde-io"
}

variable "image_tag" {
  type    = string
  default = "latest"
}

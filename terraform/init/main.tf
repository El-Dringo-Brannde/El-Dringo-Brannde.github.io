resource "google_project_service" "required_service" {
  for_each           = toset(var.required_services)
  project            = var.project_id
  service            = each.value
  disable_on_destroy = false
}

resource "google_artifact_registry_repository" "portfolio" {
  project       = var.project_id
  location      = "us-central1"
  repository_id = "portfolio"
  description   = "Docker images for the portfolio website."
  format        = "DOCKER"

  depends_on = [
    google_project_service.required_service,
    module.service_accounts,
  ]
}

module "service_accounts" {
  source     = "terraform-google-modules/service-accounts/google"
  version    = "~> 5.0"
  project_id = var.project_id
  names      = ["deployer"]
  project_roles = [
    "${var.project_id}=>roles/run.admin",
    "${var.project_id}=>roles/storage.admin",
    "${var.project_id}=>roles/artifactregistry.admin",
    "${var.project_id}=>roles/iam.serviceAccountAdmin",
    "${var.project_id}=>roles/serviceusage.serviceUsageAdmin",
    "${var.project_id}=>roles/resourcemanager.projectIamAdmin",
    "${var.project_id}=>roles/iam.serviceAccountUser",
  ]
}

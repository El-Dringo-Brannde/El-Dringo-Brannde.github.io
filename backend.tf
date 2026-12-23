terraform {
  required_version = ">= 1.3"
  backend "gcs" {
    bucket = "el-dringo-brannde-io-tfstate"
    prefix = "portfolio/prod"
  }
  required_providers {
    google = {
      source  = "hashicorp/google"
      version = "~> 6.0"
    }
    random = {
      source  = "hashicorp/random"
      version = "~> 3.6"
    }
  }
}

provider "google" {
  credentials = var.cicd == true ? var.credentials : null
  project     = var.project_id

  region = "us-central1"
  zone   = "us-central1-a"
}

module "init" {
  source     = "./terraform/init/"
  project_id = var.project_id
}

module "deploy" {
  source     = "./terraform/"
  project_id = var.project_id
  image_tag  = var.image_tag

  depends_on = [module.init]
}

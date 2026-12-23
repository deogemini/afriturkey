-- MariaDB dump 10.19  Distrib 10.4.32-MariaDB, for Win64 (AMD64)
--
-- Host: localhost    Database: afriturkiye
-- ------------------------------------------------------
-- Server version	10.4.32-MariaDB

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Current Database: `afriturkiye`
--

CREATE DATABASE /*!32312 IF NOT EXISTS*/ `afriturkiye` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci */;

USE `afriturkiye`;

--
-- Table structure for table `appointment_requests`
--

DROP TABLE IF EXISTS `appointment_requests`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `appointment_requests` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `phone` varchar(40) NOT NULL,
  `email` varchar(255) NOT NULL,
  `notes` text DEFAULT NULL,
  `status` varchar(255) NOT NULL DEFAULT 'new',
  `admin_notes` text DEFAULT NULL,
  `contacted_at` timestamp NULL DEFAULT NULL,
  `ip_address` varchar(45) DEFAULT NULL,
  `user_agent` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `appointment_requests_status_index` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `appointment_requests`
--

LOCK TABLES `appointment_requests` WRITE;
/*!40000 ALTER TABLE `appointment_requests` DISABLE KEYS */;
/*!40000 ALTER TABLE `appointment_requests` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `cache`
--

DROP TABLE IF EXISTS `cache`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `cache` (
  `key` varchar(255) NOT NULL,
  `value` mediumtext NOT NULL,
  `expiration` bigint(20) NOT NULL,
  PRIMARY KEY (`key`),
  KEY `cache_expiration_index` (`expiration`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `cache`
--

LOCK TABLES `cache` WRITE;
/*!40000 ALTER TABLE `cache` DISABLE KEYS */;
/*!40000 ALTER TABLE `cache` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `cache_locks`
--

DROP TABLE IF EXISTS `cache_locks`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `cache_locks` (
  `key` varchar(255) NOT NULL,
  `owner` varchar(255) NOT NULL,
  `expiration` bigint(20) NOT NULL,
  PRIMARY KEY (`key`),
  KEY `cache_locks_expiration_index` (`expiration`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `cache_locks`
--

LOCK TABLES `cache_locks` WRITE;
/*!40000 ALTER TABLE `cache_locks` DISABLE KEYS */;
/*!40000 ALTER TABLE `cache_locks` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `clinical_cases`
--

DROP TABLE IF EXISTS `clinical_cases`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `clinical_cases` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `slug` varchar(255) NOT NULL,
  `title` varchar(255) NOT NULL,
  `category` varchar(255) NOT NULL,
  `label` varchar(255) DEFAULT NULL,
  `summary` text DEFAULT NULL,
  `image` varchar(255) DEFAULT NULL,
  `secondary_image` varchar(255) DEFAULT NULL,
  `image_alt` varchar(255) DEFAULT NULL,
  `secondary_image_alt` varchar(255) DEFAULT NULL,
  `secondary_image_label` varchar(40) DEFAULT NULL,
  `layout` varchar(255) NOT NULL,
  `section` varchar(255) NOT NULL DEFAULT 'featured',
  `url` varchar(255) DEFAULT NULL,
  `cta_label` varchar(255) DEFAULT NULL,
  `has_full_journey` tinyint(1) NOT NULL DEFAULT 0,
  `sort_order` smallint(5) unsigned NOT NULL DEFAULT 0,
  `is_published` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `clinical_cases_slug_unique` (`slug`)
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `clinical_cases`
--

LOCK TABLES `clinical_cases` WRITE;
/*!40000 ALTER TABLE `clinical_cases` DISABLE KEYS */;
INSERT INTO `clinical_cases` (`id`, `slug`, `title`, `category`, `label`, `summary`, `image`, `image_alt`, `layout`, `section`, `url`, `cta_label`, `has_full_journey`, `sort_order`, `is_published`, `created_at`, `updated_at`) VALUES (1,'bilateral','Bilateral Posterior Implant Rehabilitation','IMPLANT DENTISTRY','REAL CLINICAL JOURNEY · CASE 01','Two missing lower molars restored with a digitally planned, screw-retained zirconia solution.','/images/site/8abe4cca67b0.jpg','Genuine pre-treatment and final intraoral photographs documenting bilateral lower molar implant rehabilitation','bilateral','featured','/cases/bilateral','Explore the complete journey ↗',1,0,1,'2026-12-01 11:34:06','2026-12-01 11:34:06'),(2,'endodontic','Endodontic Care & Internal Bleaching','Aesthetic / Endodontic','REAL CLINICAL JOURNEY · 02','How a trauma-discolored front tooth was treated with root canal therapy, internal bleaching, and a final composite restoration.','/images/site/e4ab4a48734a.jpg','Actual clinical photographs of tooth 11 before and after root canal therapy, internal bleaching, and composite restoration','endodontic','featured','/cases/endodontic','Explore the Complete Journey →',1,1,1,'2026-12-01 11:34:06','2026-12-01 11:34:06'),(3,'ridge-expansion','Ridge Expansion & Rehabilitation','Implant Surgery',NULL,'Illustrated workflow from narrow ridge assessment to restoration.',NULL,NULL,'illustration','featured','/#contact','View case preview →',0,2,1,'2026-12-01 11:34:06','2026-12-01 11:34:06'),(4,'all-on-5','Upper-Arch Rehabilitation with All-on-5 Implants','IMPLANT REHABILITATION · CASE 04','REAL PATIENT JOURNEY','From compromised upper teeth to a fixed implant-supported restoration — with temporary fixed teeth delivered within 24 hours.','/images/site/5ad760575610.jpg','Actual before and after clinical photographs of upper-arch rehabilitation','brief-photo','more','/cases/all-on-5','Explore the complete journey',1,3,1,'2026-12-01 11:34:06','2026-12-01 11:34:06'),(5,'all-on-4','Full-Arch Rehabilitation with All-on-4 Implants','IMPLANT REHABILITATION · CASE 05','REAL PATIENT JOURNEY','A 90-year-old patient’s journey from unstable upper teeth to a fixed, confident smile.','/images/site/e7536cf07f53.jpg','Actual clinical before and after photos showing the upper-arch rehabilitation','brief-photo','more','/cases/all-on-4','Explore the complete journey',1,4,1,'2026-12-01 11:34:06','2026-12-01 11:34:06'),(6,'anterior','Single Anterior Implant with Immediate Provisional Restoration','IMMEDIATE IMPLANT · TEMPORARY FIXED CROWN','CASE 06 · AESTHETIC ZONE','One damaged front tooth. A fixed provisional crown delivered the same day—with the final crown still pending.','/images/site/bcff5492c912.jpg','Real before and follow-up photos of front-tooth immediate implant provisional','anterior','more','/cases/anterior','Explore the complete journey ↗',1,5,1,'2026-12-01 11:34:06','2026-12-01 11:34:06'),(7,'ceramic-crowns','Rehabilitation with Ceramic Crowns','RESTORATIVE & PROSTHODONTICS','07',NULL,NULL,NULL,'placeholder','more',NULL,'Clinical details & photographs to follow',0,6,1,'2026-12-01 11:34:06','2026-12-01 11:34:06');
INSERT INTO `clinical_cases` (`id`, `slug`, `title`, `category`, `label`, `summary`, `image`, `secondary_image`, `image_alt`, `secondary_image_alt`, `secondary_image_label`, `layout`, `section`, `url`, `cta_label`, `has_full_journey`, `sort_order`, `is_published`, `created_at`, `updated_at`) VALUES (8,'traumatized-tooth-11','A Traumatized Front Tooth, Preserved and Restored','ENDODONTICS + AESTHETIC PROSTHODONTICS · CASE 08','REAL PATIENT JOURNEY','Non-vital tooth 11 with an open apex and periapical finding — treated with root canal therapy and a customized layered-zirconia crown.','/images/site/5e408aaaaa13.webp','/images/site/4396487650dc.webp','Traumatized, discolored tooth 11 before treatment','Natural-looking layered-zirconia restoration at delivery','AT DELIVERY','paired-photo','more','/cases/endodontic','Explore the documented journey',1,7,1,'2026-12-22 11:06:16','2026-12-22 11:06:16'),(9,'clear-aligner-therapy','A Straighter Smile with Clear Aligner Therapy','ORTHODONTICS + CLEAR ALIGNERS · CASE 09','REAL PATIENT JOURNEY','Dr. Alaa documents anterior dental crowding and the visible changes achieved during clear aligner treatment, with photographs from all three stages.','/images/site/338e70cdf24e.webp','/images/site/2675b7e82940.webp','Before clear aligner treatment: lower anterior crowding','After clear aligner treatment: improved anterior alignment','AFTER','paired-photo','more','/services/orthodontics','Explore the complete clinical journey',1,8,1,'2026-12-22 11:06:16','2026-12-22 11:06:16');
/*!40000 ALTER TABLE `clinical_cases` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `failed_jobs`
--

DROP TABLE IF EXISTS `failed_jobs`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `failed_jobs` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `uuid` varchar(255) NOT NULL,
  `connection` varchar(255) NOT NULL,
  `queue` varchar(255) NOT NULL,
  `payload` longtext NOT NULL,
  `exception` longtext NOT NULL,
  `failed_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `failed_jobs_uuid_unique` (`uuid`),
  KEY `failed_jobs_connection_queue_failed_at_index` (`connection`,`queue`,`failed_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `failed_jobs`
--

LOCK TABLES `failed_jobs` WRITE;
/*!40000 ALTER TABLE `failed_jobs` DISABLE KEYS */;
/*!40000 ALTER TABLE `failed_jobs` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `gallery_slides`
--

DROP TABLE IF EXISTS `gallery_slides`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `gallery_slides` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `title` varchar(255) NOT NULL,
  `aria_label` varchar(255) NOT NULL,
  `dot_label` varchar(255) NOT NULL,
  `image` varchar(255) NOT NULL,
  `image_alt` varchar(255) NOT NULL,
  `sort_order` smallint(5) unsigned NOT NULL DEFAULT 0,
  `is_active` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `gallery_slides`
--

LOCK TABLES `gallery_slides` WRITE;
/*!40000 ALTER TABLE `gallery_slides` DISABLE KEYS */;
INSERT INTO `gallery_slides` VALUES (1,'Reception & patient lounge','AfriTurkiye reception and patient lounge','Show reception photograph','/images/site/6787b4425260.jpg','AfriTurkiye Dental & Implant Center reception, waiting lounge and front desk',1,1,'2026-12-01 11:34:06','2026-12-01 11:34:06'),(2,'Modern dental treatment suite','AfriTurkiye dental treatment room','Show treatment room photograph','/images/site/393069d5d29f.jpg','AfriTurkiye modern dental treatment room with panoramic city view',2,1,'2026-12-01 11:34:06','2026-12-01 11:34:06'),(3,'Dental operating microscope','Dental operating microscope','Show dental operating microscope photograph','/images/site/51bc01bb8698.jpg','AfriTurkiye dental operating microscope — user-supplied feature artwork',3,1,'2026-12-01 11:34:06','2026-12-01 11:34:06'),(4,'Digital laboratory & 3D printing','In-house 3D printing & digital laboratory','Show 3D printing and digital laboratory photograph','/images/site/ff2d2ea4a7a0.jpg','Dental 3D printer, digital implant design and printed dental models',4,1,'2026-12-01 11:34:06','2026-12-01 11:34:06'),(5,'3D imaging · Castellini CBCT','3D imaging & CBCT diagnostics','Show dental CBCT imaging photograph','/images/site/ada6562a3472.jpg','Castellini X-Radius Compact 3D imaging suite with dental CBCT planning workstation',5,1,'2026-12-01 11:34:06','2026-12-01 11:34:06'),(6,'Meet the AfriTurkiye Team','Meet the AfriTurkiye team','Show AfriTurkiye team photograph','/images/site/a59235d537a1.webp','The AfriTurkiye dental team seated together inside the clinic.',0,1,'2026-12-01 11:34:06','2026-12-01 11:34:06');
/*!40000 ALTER TABLE `gallery_slides` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `job_batches`
--

DROP TABLE IF EXISTS `job_batches`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `job_batches` (
  `id` varchar(255) NOT NULL,
  `name` varchar(255) NOT NULL,
  `total_jobs` int(11) NOT NULL,
  `pending_jobs` int(11) NOT NULL,
  `failed_jobs` int(11) NOT NULL,
  `failed_job_ids` longtext NOT NULL,
  `options` mediumtext DEFAULT NULL,
  `cancelled_at` int(11) DEFAULT NULL,
  `created_at` int(11) NOT NULL,
  `finished_at` int(11) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `job_batches`
--

LOCK TABLES `job_batches` WRITE;
/*!40000 ALTER TABLE `job_batches` DISABLE KEYS */;
/*!40000 ALTER TABLE `job_batches` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `jobs`
--

DROP TABLE IF EXISTS `jobs`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `jobs` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `queue` varchar(255) NOT NULL,
  `payload` longtext NOT NULL,
  `attempts` smallint(5) unsigned NOT NULL,
  `reserved_at` int(10) unsigned DEFAULT NULL,
  `available_at` int(10) unsigned NOT NULL,
  `created_at` int(10) unsigned NOT NULL,
  PRIMARY KEY (`id`),
  KEY `jobs_queue_index` (`queue`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `jobs`
--

LOCK TABLES `jobs` WRITE;
/*!40000 ALTER TABLE `jobs` DISABLE KEYS */;
/*!40000 ALTER TABLE `jobs` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `migrations`
--

DROP TABLE IF EXISTS `migrations`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `migrations` (
  `id` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `migration` varchar(255) NOT NULL,
  `batch` int(11) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=16 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `migrations`
--

LOCK TABLES `migrations` WRITE;
/*!40000 ALTER TABLE `migrations` DISABLE KEYS */;
INSERT INTO `migrations` VALUES (1,'0001_01_01_000000_create_users_table',1),(2,'0001_01_01_000001_create_cache_table',1),(3,'0001_01_01_000002_create_jobs_table',1),(4,'2026_12_01_141353_create_site_settings_table',1),(5,'2026_12_01_141354_create_opening_hours_table',1),(6,'2026_12_01_141355_create_gallery_slides_table',1),(7,'2026_12_01_141356_create_services_table',1),(8,'2026_12_01_141357_create_team_members_table',1),(9,'2026_12_01_141358_create_clinical_cases_table',1),(10,'2026_12_01_141359_create_publications_table',1),(11,'2026_12_01_141400_create_publication_chapters_table',1),(12,'2026_12_01_141401_create_publication_articles_table',1),(13,'2026_12_01_141402_create_appointment_requests_table',1),(14,'2026_12_01_142634_add_is_admin_to_users_table',1),(15,'2026_12_22_110616_add_secondary_images_to_clinical_cases_table',2);
/*!40000 ALTER TABLE `migrations` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `opening_hours`
--

DROP TABLE IF EXISTS `opening_hours`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `opening_hours` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `label` varchar(255) NOT NULL,
  `hours` varchar(255) NOT NULL,
  `is_closed` tinyint(1) NOT NULL DEFAULT 0,
  `sort_order` smallint(5) unsigned NOT NULL DEFAULT 0,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `opening_hours`
--

LOCK TABLES `opening_hours` WRITE;
/*!40000 ALTER TABLE `opening_hours` DISABLE KEYS */;
INSERT INTO `opening_hours` VALUES (1,'Monday – Thursday','9:00 AM – 5:30 PM',0,0,'2026-12-01 11:34:06','2026-12-01 11:34:06'),(2,'Friday','9:00 AM – 12:30 PM',0,1,'2026-12-01 11:34:06','2026-12-01 11:34:06'),(3,'Saturday','9:00 AM – 5:30 PM',0,2,'2026-12-01 11:34:06','2026-12-01 11:34:06'),(4,'Sunday & Public Holidays','Closed',1,3,'2026-12-01 11:34:06','2026-12-01 11:34:06');
/*!40000 ALTER TABLE `opening_hours` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `password_reset_tokens`
--

DROP TABLE IF EXISTS `password_reset_tokens`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `password_reset_tokens` (
  `email` varchar(255) NOT NULL,
  `token` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `password_reset_tokens`
--

LOCK TABLES `password_reset_tokens` WRITE;
/*!40000 ALTER TABLE `password_reset_tokens` DISABLE KEYS */;
/*!40000 ALTER TABLE `password_reset_tokens` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `publication_articles`
--

DROP TABLE IF EXISTS `publication_articles`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `publication_articles` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `publication_id` bigint(20) unsigned NOT NULL,
  `section` varchar(255) NOT NULL,
  `title` varchar(255) NOT NULL,
  `category` varchar(255) NOT NULL,
  `page` smallint(5) unsigned NOT NULL,
  `sort_order` smallint(5) unsigned NOT NULL DEFAULT 0,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `publication_articles_publication_id_foreign` (`publication_id`),
  CONSTRAINT `publication_articles_publication_id_foreign` FOREIGN KEY (`publication_id`) REFERENCES `publications` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=15 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `publication_articles`
--

LOCK TABLES `publication_articles` WRITE;
/*!40000 ALTER TABLE `publication_articles` DISABLE KEYS */;
INSERT INTO `publication_articles` VALUES (1,1,'research','Carrier-Based Obturation: Fixed vs Variable Taper','Endodontics',22,0,'2026-12-01 11:34:06','2026-12-01 11:34:06'),(2,1,'research','Apical Gutta-Percha Extrusion: Fixed vs Variable Taper','Endodontics',27,1,'2026-12-01 11:34:06','2026-12-01 11:34:06'),(3,1,'research','2D vs 3D Micro-CT Assessment of Obturation Voids','Endodontics',32,2,'2026-12-01 11:34:06','2026-12-01 11:34:06'),(4,1,'research','NaOCl Concentration and Clear-Aligner Attachment Bond Strength','Orthodontics',37,3,'2026-12-01 11:34:06','2026-12-01 11:34:06'),(5,1,'research','NaOCl Concentration, Application Time & Attachment Bond Strength','Orthodontics',41,4,'2026-12-01 11:34:06','2026-12-01 11:34:06'),(6,1,'research','SEM Evaluation of Enamel after NaOCl Deproteinization','Orthodontics',44,5,'2026-12-01 11:34:06','2026-12-01 11:34:06'),(7,1,'case','Four-Implant Mandibular Rehabilitation','Implantology',48,6,'2026-12-01 11:34:06','2026-12-01 11:34:06'),(8,1,'case','Maxillary All-on-Four in an Older Patient','Implantology',60,7,'2026-12-01 11:34:06','2026-12-01 11:34:06'),(9,1,'case','Clear Aligners for Spacing, Overjet & Deep Bite','Orthodontics',69,8,'2026-12-01 11:34:06','2026-12-01 11:34:06'),(10,1,'case','Immediate Full-Arch Maxillary Rehabilitation (Five Implants)','Implantology',77,9,'2026-12-01 11:34:06','2026-12-01 11:34:06'),(11,1,'case','Bilateral Posterior Mandibular Implants','Implantology',89,10,'2026-12-01 11:34:06','2026-12-01 11:34:06'),(12,1,'case','Early Maxillary Transverse Expansion','Orthodontics',92,11,'2026-12-01 11:34:06','2026-12-01 11:34:06'),(13,1,'case','Fluorosis & Maxillary Anterior Ceramic Rehabilitation','Restorative / Prosthodontics',97,12,'2026-12-01 11:34:06','2026-12-01 11:34:06'),(14,1,'case','Immediate Implant with an Anterior Provisional Crown','Implantology',105,13,'2026-12-01 11:34:06','2026-12-01 11:34:06');
/*!40000 ALTER TABLE `publication_articles` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `publication_chapters`
--

DROP TABLE IF EXISTS `publication_chapters`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `publication_chapters` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `publication_id` bigint(20) unsigned NOT NULL,
  `page` smallint(5) unsigned NOT NULL,
  `title` varchar(255) NOT NULL,
  `description` varchar(255) DEFAULT NULL,
  `is_featured` tinyint(1) NOT NULL DEFAULT 0,
  `sort_order` smallint(5) unsigned NOT NULL DEFAULT 0,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `publication_chapters_publication_id_foreign` (`publication_id`),
  CONSTRAINT `publication_chapters_publication_id_foreign` FOREIGN KEY (`publication_id`) REFERENCES `publications` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=15 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `publication_chapters`
--

LOCK TABLES `publication_chapters` WRITE;
/*!40000 ALTER TABLE `publication_chapters` DISABLE KEYS */;
INSERT INTO `publication_chapters` VALUES (1,1,1,'Cover',NULL,0,0,'2026-12-01 11:34:06','2026-12-01 11:34:06'),(2,1,2,'Issue Navigator',NULL,0,1,'2026-12-01 11:34:06','2026-12-01 11:34:06'),(3,1,3,'Managing Director’s Message',NULL,0,2,'2026-12-01 11:34:06','2026-12-01 11:34:06'),(4,1,4,'About AfriTurkiye',NULL,0,3,'2026-12-01 11:34:06','2026-12-01 11:34:06'),(5,1,7,'Meet the Team',NULL,0,4,'2026-12-01 11:34:06','2026-12-01 11:34:06'),(6,1,10,'Our Services',NULL,0,5,'2026-12-01 11:34:06','2026-12-01 11:34:06'),(7,1,14,'Technology & Digital Dentistry','Diagnostics, scanning, planning and 3D printing.',1,6,'2026-12-01 11:34:06','2026-12-01 11:34:06'),(8,1,21,'Scientific Research','Three endodontic and three orthodontic research manuscripts.',1,7,'2026-12-01 11:34:06','2026-12-01 11:34:06'),(9,1,47,'Clinical Cases','Implants, orthodontics and restorative rehabilitation.',1,8,'2026-12-01 11:34:06','2026-12-01 11:34:06'),(10,1,111,'Patient Education','Practical oral-health guidance for everyday care.',1,9,'2026-12-01 11:34:06','2026-12-01 11:34:06'),(11,1,118,'News & Events',NULL,0,10,'2026-12-01 11:34:06','2026-12-01 11:34:06'),(12,1,119,'Around AfriTurkiye',NULL,0,11,'2026-12-01 11:34:06','2026-12-01 11:34:06'),(13,1,120,'What’s Coming Next',NULL,0,12,'2026-12-01 11:34:06','2026-12-01 11:34:06'),(14,1,121,'Contacts & Referrals',NULL,0,13,'2026-12-01 11:34:06','2026-12-01 11:34:06');
/*!40000 ALTER TABLE `publication_chapters` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `publications`
--

DROP TABLE IF EXISTS `publications`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `publications` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `slug` varchar(255) NOT NULL,
  `title` varchar(255) NOT NULL,
  `volume` smallint(5) unsigned NOT NULL,
  `issue` smallint(5) unsigned NOT NULL,
  `published_on` date NOT NULL,
  `page_count` smallint(5) unsigned NOT NULL,
  `cover_image` varchar(255) NOT NULL,
  `pages_directory` varchar(255) NOT NULL,
  `pdf_url` varchar(255) DEFAULT NULL,
  `headline` varchar(255) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `is_published` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `publications_slug_unique` (`slug`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `publications`
--

LOCK TABLES `publications` WRITE;
/*!40000 ALTER TABLE `publications` DISABLE KEYS */;
INSERT INTO `publications` VALUES (1,'clinical-magazine-vol-01-issue-01','AfriTurkiye Clinical Magazine',1,1,'2026-10-01',122,'/images/site/83b3a2a63364.webp','images/magazine',NULL,'THE INAUGURAL EDITION · OCTOBER 2026','A 122-page clinical publication featuring digital dentistry, scientific research in endodontics and orthodontics, real clinical cases across specialties, and patient education.',1,'2026-12-01 11:34:06','2026-12-01 11:34:06');
/*!40000 ALTER TABLE `publications` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `services`
--

DROP TABLE IF EXISTS `services`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `services` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `slug` varchar(255) NOT NULL,
  `name` varchar(255) NOT NULL,
  `summary` varchar(255) NOT NULL,
  `photo_description` varchar(255) DEFAULT NULL,
  `image` varchar(255) NOT NULL,
  `image_alt` varchar(255) NOT NULL,
  `preview_class` varchar(255) DEFAULT NULL,
  `badge` varchar(255) NOT NULL,
  `is_enlargeable` tinyint(1) NOT NULL DEFAULT 0,
  `enlarge_label` varchar(255) DEFAULT NULL,
  `enlarge_note` varchar(255) DEFAULT NULL,
  `case_url` varchar(255) DEFAULT NULL,
  `case_label` varchar(255) DEFAULT NULL,
  `sort_order` smallint(5) unsigned NOT NULL DEFAULT 0,
  `is_active` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `services_slug_unique` (`slug`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `services`
--

LOCK TABLES `services` WRITE;
/*!40000 ALTER TABLE `services` DISABLE KEYS */;
INSERT INTO `services` VALUES (1,'endodontics','Endodontics','Microscope-assisted root canal treatment, complex cases and retreatment.','Microscope-assisted care · In-clinic photography','/images/site/bb305f89b88c.jpg','Actual AfriTurkiye dentist performing microscope-assisted dentistry; dental operating microscope and live treatment monitor.','endo-photo','ACTUAL CLINIC PHOTO',0,NULL,NULL,'/cases/endodontic','View clinical journey ↗',0,1,'2026-12-01 11:34:06','2026-12-01 11:34:06'),(2,'implants','Dental Implants','Digital planning, guided placement and implant-supported restorations.','Before · Implant OPG · After','/images/site/03d3d101cc1a.jpg','Three-photo clinical implant treatment preview: pre-treatment intraoral photograph, post-treatment intraoral photograph, and panoramic implant radiograph.','implant-photo','REAL CLINICAL CASE',0,NULL,NULL,'/cases/bilateral','View implant journey ↗',1,1,'2026-12-01 11:34:06','2026-12-01 11:34:06'),(3,'orthodontics','Orthodontics','Personalized braces and aligner treatment with specialist supervision.','Actual clinical case · Clear aligner treatment','/images/site/7cfcceae4738.jpg','Actual clinical before-and-after photographs showing an orthodontic clear aligner treatment.','service-concept clinical-photo orth-photo','REAL CASE · BEFORE / AFTER',1,'Enlarge orthodontic before and after images','Actual clinical case · Clear aligner treatment',NULL,NULL,2,1,'2026-12-01 11:34:06','2026-12-01 11:34:06'),(4,'restorative','Restorative & Aesthetic','Natural-looking ceramic restorations, veneers, whitening and smile planning.','VITA shade matching · Patient photograph','/images/site/bd3f032a4714.jpg','Actual clinical photograph of dental shade selection using VITA 1M1 and 1M2 shade tabs, shown in landscape orientation.','service-concept clinical-photo','ACTUAL CLINICAL PHOTO',1,'Enlarge restorative and aesthetic dentistry photograph','VITA shade matching · Patient photograph',NULL,NULL,3,1,'2026-12-01 11:34:06','2026-12-01 11:34:06'),(5,'prosthodontics','Prosthodontics','Crowns, bridges, full-mouth rehabilitation and complex restorative care.','Ceramic restorations · Laboratory photograph','/images/site/20d126e40fe3.jpg','Actual laboratory photograph of anterior ceramic crown restorations on a dental model.','service-concept clinical-photo','REAL LABORATORY PHOTO',1,'Enlarge prosthodontic ceramic restoration photograph','Ceramic restorations · Laboratory photograph',NULL,NULL,4,1,'2026-12-01 11:34:06','2026-12-01 11:34:06'),(6,'prevention','Prevention & Family Care','Professional cleaning, guided biofilm therapy and everyday dental wellness.',NULL,'/images/site/5535598f7354.webp','A concept illustration of a smiling adult and child, toothbrush and protective shield.','service-concept','DESIGN ILLUSTRATION',1,'Enlarge illustration for Prevention & Family Care',NULL,NULL,NULL,5,1,'2026-12-01 11:34:06','2026-12-01 11:34:06');
/*!40000 ALTER TABLE `services` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `sessions`
--

DROP TABLE IF EXISTS `sessions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `sessions` (
  `id` varchar(255) NOT NULL,
  `user_id` bigint(20) unsigned DEFAULT NULL,
  `ip_address` varchar(45) DEFAULT NULL,
  `user_agent` text DEFAULT NULL,
  `payload` longtext NOT NULL,
  `last_activity` int(11) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `sessions_user_id_index` (`user_id`),
  KEY `sessions_last_activity_index` (`last_activity`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `sessions`
--

LOCK TABLES `sessions` WRITE;
/*!40000 ALTER TABLE `sessions` DISABLE KEYS */;
/*!40000 ALTER TABLE `sessions` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `site_settings`
--

DROP TABLE IF EXISTS `site_settings`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `site_settings` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `key` varchar(255) NOT NULL,
  `value` text DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `site_settings_key_unique` (`key`)
) ENGINE=InnoDB AUTO_INCREMENT=16 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `site_settings`
--

LOCK TABLES `site_settings` WRITE;
/*!40000 ALTER TABLE `site_settings` DISABLE KEYS */;
INSERT INTO `site_settings` VALUES (1,'clinic_name','AfriTurkiye Dental & Implant Centre','2026-12-01 11:34:06','2026-12-01 11:34:06'),(2,'tagline','Specialized Dentistry · Dar es Salaam, Tanzania','2026-12-01 11:34:06','2026-12-01 11:34:06'),(3,'phone','+255 679 505 500','2026-12-01 11:34:06','2026-12-01 11:34:06'),(4,'phone_href','tel:+255679505500','2026-12-01 11:34:06','2026-12-01 11:34:06'),(5,'whatsapp_url','https://wa.me/255679505500','2026-12-01 11:34:06','2026-12-01 11:34:06'),(6,'email','info@afriturkiye.com','2026-12-01 11:34:06','2026-12-01 11:34:06'),(7,'building','Mwanga Tower · 7th Floor','2026-12-01 11:34:06','2026-12-01 11:34:06'),(8,'address_line_1','7th Floor, Mwanga Tower Building','2026-12-01 11:34:06','2026-12-01 11:34:06'),(9,'address_line_2','New Bagamoyo Road, Kijitonyama, Dar es Salaam','2026-12-01 11:34:06','2026-12-01 11:34:06'),(10,'area','Kijitonyama · Dar es Salaam','2026-12-01 11:34:06','2026-12-01 11:34:06'),(11,'maps_search_url','https://www.google.com/maps/search/?api=1&query=AFRITURKIYE+DENTAL+%26+IMPLANT+CENTRE%2C+Dar+es+Salaam%2C+Tanzania&query_place_id=ChIJk3hngohNXBgRMMKCKFerMuo','2026-12-01 11:34:06','2026-12-01 11:34:06'),(12,'maps_directions_url','https://www.google.com/maps/dir/?api=1&destination=AFRITURKIYE+DENTAL+%26+IMPLANT+CENTRE%2C+Dar+es+Salaam%2C+Tanzania&destination_place_id=ChIJk3hngohNXBgRMMKCKFerMuo','2026-12-01 11:34:06','2026-12-01 11:34:06'),(13,'maps_embed_url','https://maps.google.com/maps?q=66FV%2BHHP%2C+NEW+Bagamoyo+Rd%2C+Dar+es+Salaam%2C+Tanzania&z=17&output=embed','2026-12-01 11:34:06','2026-12-01 11:34:06'),(14,'logo','/images/site/ac20fe5d3fec.png','2026-12-01 11:34:06','2026-12-01 11:34:06'),(15,'footer_text','Unmatched Excellence in Dental Care. Specialist-led, digitally enabled dentistry in Dar es Salaam.','2026-12-01 11:34:06','2026-12-01 11:34:06');
/*!40000 ALTER TABLE `site_settings` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `team_members`
--

DROP TABLE IF EXISTS `team_members`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `team_members` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `role` varchar(255) NOT NULL,
  `initials` varchar(4) NOT NULL,
  `team_group` varchar(255) NOT NULL,
  `category` varchar(255) DEFAULT NULL,
  `photo` varchar(255) DEFAULT NULL,
  `sort_order` smallint(5) unsigned NOT NULL DEFAULT 0,
  `is_active` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `team_members`
--

LOCK TABLES `team_members` WRITE;
/*!40000 ALTER TABLE `team_members` DISABLE KEYS */;
INSERT INTO `team_members` VALUES (1,'Dr. Almeqdad Hassan','Managing Director & Endodontist','AH','leadership','Specialist Dentistry',NULL,0,1,'2026-12-01 11:34:06','2026-12-01 11:34:06'),(2,'Dr. Alaa Elsharif','Orthodontist','AE','leadership','Specialist Dentistry',NULL,1,1,'2026-12-01 11:34:06','2026-12-01 11:34:06'),(3,'Sadick Mndoholele','Director of Administration & HR','SM','leadership','Leadership & Administration',NULL,2,1,'2026-12-01 11:34:06','2026-12-01 11:34:06'),(4,'Alisha Ismail','Oral Hygienist','AI','clinical',NULL,NULL,3,1,'2026-12-01 11:34:06','2026-12-01 11:34:06'),(5,'Grace Green','Head Nurse','GG','clinical',NULL,NULL,4,1,'2026-12-01 11:34:06','2026-12-01 11:34:06'),(6,'Daines Elias','Dental Nurse','DE','clinical',NULL,NULL,5,1,'2026-12-01 11:34:06','2026-12-01 11:34:06'),(7,'Zuhura Janja','Sterilization Officer','ZJ','clinical',NULL,NULL,6,1,'2026-12-01 11:34:06','2026-12-01 11:34:06'),(8,'Hawa Mkali','Receptionist & Administrative Assistant','HM','operations',NULL,NULL,7,1,'2026-12-01 11:34:06','2026-12-01 11:34:06'),(9,'Abdulhakim Mustafa','Procurement, Administration & Marketing Officer','AM','operations',NULL,NULL,8,1,'2026-12-01 11:34:06','2026-12-01 11:34:06'),(10,'Mwita Jackson','Cleaning & Hygiene','MJ','operations',NULL,NULL,9,1,'2026-12-01 11:34:06','2026-12-01 11:34:06');
/*!40000 ALTER TABLE `team_members` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `users` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `email_verified_at` timestamp NULL DEFAULT NULL,
  `password` varchar(255) NOT NULL,
  `is_admin` tinyint(1) NOT NULL DEFAULT 0,
  `remember_token` varchar(100) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `users_email_unique` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,'AfriTurkiye Admin','admin@afriturkiye.com','2026-12-01 11:34:06','$2y$12$Qf/xNcurFZyDK2m/4Qzz8ujYP24CLS.vNR5M1Hj9XWvyU7dl8Dynm',1,NULL,'2026-12-01 11:34:06','2026-12-01 11:34:06');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed

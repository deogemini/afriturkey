<?php

namespace Database\Seeders;

use App\Models\ClinicalCase;
use App\Models\GallerySlide;
use App\Models\OpeningHour;
use App\Models\Publication;
use App\Models\Service;
use App\Models\SiteSetting;
use App\Models\TeamMember;
use Illuminate\Database\Seeder;

class SiteContentSeeder extends Seeder
{
    private const MAPS_SEARCH = 'https://www.google.com/maps/search/?api=1&query=AFRITURKIYE+DENTAL+%26+IMPLANT+CENTRE%2C+Dar+es+Salaam%2C+Tanzania&query_place_id=ChIJk3hngohNXBgRMMKCKFerMuo';

    /**
     * Seed every piece of content shown on the AfriTurkiye website.
     */
    public function run(): void
    {
        $this->seedSettings();
        $this->seedOpeningHours();
        $this->seedGallery();
        $this->call(GallerySlideShowcaseSeeder::class);
        $this->seedServices();
        $this->seedTeam();
        $this->seedCases();
        $this->call(ClinicalCaseShowcaseSeeder::class);
        $this->seedPublications();
    }

    private function seedSettings(): void
    {
        $settings = [
            'clinic_name' => 'AfriTurkiye Dental & Implant Centre',
            'tagline' => 'Specialized Dentistry · Dar es Salaam, Tanzania',
            'phone' => '+255 679 505 500',
            'phone_href' => 'tel:+255679505500',
            'whatsapp_url' => 'https://wa.me/255679505500',
            'email' => 'info@afriturkiye.com',
            'building' => 'Mwanga Tower · 7th Floor',
            'address_line_1' => '7th Floor, Mwanga Tower Building',
            'address_line_2' => 'New Bagamoyo Road, Kijitonyama, Dar es Salaam',
            'area' => 'Kijitonyama · Dar es Salaam',
            'maps_search_url' => self::MAPS_SEARCH,
            'maps_directions_url' => 'https://www.google.com/maps/dir/?api=1&destination=AFRITURKIYE+DENTAL+%26+IMPLANT+CENTRE%2C+Dar+es+Salaam%2C+Tanzania&destination_place_id=ChIJk3hngohNXBgRMMKCKFerMuo',
            'maps_embed_url' => 'https://maps.google.com/maps?q=66FV%2BHHP%2C+NEW+Bagamoyo+Rd%2C+Dar+es+Salaam%2C+Tanzania&z=17&output=embed',
            'logo' => '/images/site/ac20fe5d3fec.png',
            'footer_text' => 'Unmatched Excellence in Dental Care. Specialist-led, digitally enabled dentistry in Dar es Salaam.',
        ];

        foreach ($settings as $key => $value) {
            SiteSetting::query()->updateOrCreate(['key' => $key], ['value' => $value]);
        }
    }

    private function seedOpeningHours(): void
    {
        $hours = [
            ['label' => 'Monday – Thursday', 'hours' => '9:00 AM – 5:30 PM', 'is_closed' => false],
            ['label' => 'Friday', 'hours' => '9:00 AM – 12:30 PM', 'is_closed' => false],
            ['label' => 'Saturday', 'hours' => '9:00 AM – 5:30 PM', 'is_closed' => false],
            ['label' => 'Sunday & Public Holidays', 'hours' => 'Closed', 'is_closed' => true],
        ];

        foreach ($hours as $order => $row) {
            OpeningHour::query()->updateOrCreate(['label' => $row['label']], [...$row, 'sort_order' => $order]);
        }
    }

    private function seedGallery(): void
    {
        $slides = [
            ['Reception & patient lounge', 'AfriTurkiye reception and patient lounge', 'Show reception photograph', '6787b4425260.jpg', 'AfriTurkiye Dental & Implant Center reception, waiting lounge and front desk'],
            ['Modern dental treatment suite', 'AfriTurkiye dental treatment room', 'Show treatment room photograph', '393069d5d29f.jpg', 'AfriTurkiye modern dental treatment room with panoramic city view'],
            ['Dental operating microscope', 'Dental operating microscope', 'Show dental operating microscope photograph', '51bc01bb8698.jpg', 'AfriTurkiye dental operating microscope — user-supplied feature artwork'],
            ['Digital laboratory & 3D printing', 'In-house 3D printing & digital laboratory', 'Show 3D printing and digital laboratory photograph', 'ff2d2ea4a7a0.jpg', 'Dental 3D printer, digital implant design and printed dental models'],
            ['3D imaging · Castellini CBCT', '3D imaging & CBCT diagnostics', 'Show dental CBCT imaging photograph', 'ada6562a3472.jpg', 'Castellini X-Radius Compact 3D imaging suite with dental CBCT planning workstation'],
        ];

        foreach ($slides as $order => [$title, $aria, $dot, $file, $alt]) {
            GallerySlide::query()->updateOrCreate(['title' => $title], [
                'aria_label' => $aria,
                'dot_label' => $dot,
                'image' => '/images/site/'.$file,
                'image_alt' => $alt,
                'sort_order' => $order,
                'is_active' => true,
            ]);
        }
    }

    private function seedServices(): void
    {
        $services = [
            [
                'slug' => 'endodontics', 'name' => 'Endodontics',
                'summary' => 'Microscope-assisted root canal treatment, complex cases and retreatment.',
                'photo_description' => 'Microscope-assisted care · In-clinic photography',
                'image' => '/images/site/bb305f89b88c.jpg',
                'image_alt' => 'Actual AfriTurkiye dentist performing microscope-assisted dentistry; dental operating microscope and live treatment monitor.',
                'preview_class' => 'endo-photo', 'badge' => 'ACTUAL CLINIC PHOTO', 'is_enlargeable' => false,
                'case_url' => '/cases/endodontic', 'case_label' => 'View clinical journey ↗',
            ],
            [
                'slug' => 'implants', 'name' => 'Dental Implants',
                'summary' => 'Digital planning, guided placement and implant-supported restorations.',
                'photo_description' => 'Before · Implant OPG · After',
                'image' => '/images/site/03d3d101cc1a.jpg',
                'image_alt' => 'Three-photo clinical implant treatment preview: pre-treatment intraoral photograph, post-treatment intraoral photograph, and panoramic implant radiograph.',
                'preview_class' => 'implant-photo', 'badge' => 'REAL CLINICAL CASE', 'is_enlargeable' => false,
                'case_url' => '/cases/bilateral', 'case_label' => 'View implant journey ↗',
            ],
            [
                'slug' => 'orthodontics', 'name' => 'Orthodontics',
                'summary' => 'Personalized braces and aligner treatment with specialist supervision.',
                'photo_description' => 'Actual clinical case · Clear aligner treatment',
                'image' => '/images/site/7cfcceae4738.jpg',
                'image_alt' => 'Actual clinical before-and-after photographs showing an orthodontic clear aligner treatment.',
                'preview_class' => 'service-concept clinical-photo orth-photo', 'badge' => 'REAL CASE · BEFORE / AFTER', 'is_enlargeable' => true,
                'enlarge_label' => 'Enlarge orthodontic before and after images', 'enlarge_note' => 'Actual clinical case · Clear aligner treatment',
            ],
            [
                'slug' => 'restorative', 'name' => 'Restorative & Aesthetic',
                'summary' => 'Natural-looking ceramic restorations, veneers, whitening and smile planning.',
                'photo_description' => 'VITA shade matching · Patient photograph',
                'image' => '/images/site/bd3f032a4714.jpg',
                'image_alt' => 'Actual clinical photograph of dental shade selection using VITA 1M1 and 1M2 shade tabs, shown in landscape orientation.',
                'preview_class' => 'service-concept clinical-photo', 'badge' => 'ACTUAL CLINICAL PHOTO', 'is_enlargeable' => true,
                'enlarge_label' => 'Enlarge restorative and aesthetic dentistry photograph', 'enlarge_note' => 'VITA shade matching · Patient photograph',
            ],
            [
                'slug' => 'prosthodontics', 'name' => 'Prosthodontics',
                'summary' => 'Crowns, bridges, full-mouth rehabilitation and complex restorative care.',
                'photo_description' => 'Ceramic restorations · Laboratory photograph',
                'image' => '/images/site/20d126e40fe3.jpg',
                'image_alt' => 'Actual laboratory photograph of anterior ceramic crown restorations on a dental model.',
                'preview_class' => 'service-concept clinical-photo', 'badge' => 'REAL LABORATORY PHOTO', 'is_enlargeable' => true,
                'enlarge_label' => 'Enlarge prosthodontic ceramic restoration photograph', 'enlarge_note' => 'Ceramic restorations · Laboratory photograph',
            ],
            [
                'slug' => 'prevention', 'name' => 'Prevention & Family Care',
                'summary' => 'Professional cleaning, guided biofilm therapy and everyday dental wellness.',
                'photo_description' => null,
                'image' => '/images/site/5535598f7354.webp',
                'image_alt' => 'A concept illustration of a smiling adult and child, toothbrush and protective shield.',
                'preview_class' => 'service-concept', 'badge' => 'DESIGN ILLUSTRATION', 'is_enlargeable' => true,
                'enlarge_label' => 'Enlarge illustration for Prevention & Family Care', 'enlarge_note' => null,
            ],
        ];

        foreach ($services as $order => $service) {
            Service::query()->updateOrCreate(['slug' => $service['slug']], [...$service, 'sort_order' => $order, 'is_active' => true]);
        }
    }

    private function seedTeam(): void
    {
        $team = [
            ['Dr. Almeqdad Hassan', 'Managing Director & Endodontist', 'AH', 'leadership', 'Specialist Dentistry', '/images/site/team/dr-almeqdad-hassan.webp'],
            ['Dr. Alaa Elsharif', 'Orthodontist', 'AE', 'leadership', 'Specialist Dentistry', '/images/site/team/dr-alaa-elsharif.webp'],
            ['Sadick Mndoholele', 'Director of Administration & HR', 'SM', 'leadership', 'Leadership & Administration', '/images/site/team/sadick-mndoholele.webp'],
            ['Alisha Ismail', 'Oral Hygienist', 'AI', 'clinical', null, '/images/site/team/alisha-ismail.webp'],
            ['Grace Green', 'Head Nurse', 'GG', 'clinical', null, '/images/site/team/grace-green.webp'],
            ['Daines Elias', 'Dental Nurse', 'DE', 'clinical', null, '/images/site/team/daines-elias.webp'],
            ['Zuhura Janja', 'Sterilization Officer', 'ZJ', 'clinical', null, '/images/site/team/zuhura-janja.webp'],
            ['Hawa Mkali', 'Receptionist & Administrative Assistant', 'HM', 'operations', null, '/images/site/team/hawa-mkali.webp'],
            ['Abdulhakim Mustafa', 'Procurement, Administration & Marketing Officer', 'AM', 'operations', null, '/images/site/team/abdulhakim-mustafa.webp'],
            ['Mwita Jackson', 'Cleaning & Hygiene', 'MJ', 'operations', null, '/images/site/team/mwita-jackson.webp'],
        ];

        foreach ($team as $order => [$name, $role, $initials, $group, $category, $photo]) {
            $teamMember = TeamMember::query()->updateOrCreate(['name' => $name], [
                'role' => $role,
                'initials' => $initials,
                'team_group' => $group,
                'category' => $category,
                'sort_order' => $order,
                'is_active' => true,
            ]);

            if (blank($teamMember->photo)) {
                $teamMember->update(['photo' => $photo]);
            }
        }
    }

    private function seedCases(): void
    {
        $cases = [
            [
                'slug' => 'bilateral', 'layout' => 'bilateral', 'section' => 'featured', 'has_full_journey' => true,
                'title' => 'Bilateral Posterior Implant Rehabilitation', 'category' => 'IMPLANT DENTISTRY',
                'label' => 'REAL CLINICAL JOURNEY · CASE 01',
                'summary' => 'Two missing lower molars restored with a digitally planned, screw-retained zirconia solution.',
                'image' => '/images/site/8abe4cca67b0.jpg',
                'image_alt' => 'Genuine pre-treatment and final intraoral photographs documenting bilateral lower molar implant rehabilitation',
                'url' => '/cases/bilateral', 'cta_label' => 'Explore the complete journey ↗',
            ],
            [
                'slug' => 'endodontic', 'layout' => 'endodontic', 'section' => 'featured', 'has_full_journey' => true,
                'title' => 'Endodontic Care & Internal Bleaching', 'category' => 'Aesthetic / Endodontic',
                'label' => 'REAL CLINICAL JOURNEY · 02',
                'summary' => 'How a trauma-discolored front tooth was treated with root canal therapy, internal bleaching, and a final composite restoration.',
                'image' => '/images/site/e4ab4a48734a.jpg',
                'image_alt' => 'Actual clinical photographs of tooth 11 before and after root canal therapy, internal bleaching, and composite restoration',
                'url' => '/cases/endodontic', 'cta_label' => 'Explore the Complete Journey →',
            ],
            [
                'slug' => 'ridge-expansion', 'layout' => 'illustration', 'section' => 'featured', 'has_full_journey' => false,
                'title' => 'Ridge Expansion & Rehabilitation', 'category' => 'Implant Surgery',
                'summary' => 'Illustrated workflow from narrow ridge assessment to restoration.',
                'url' => '/#contact', 'cta_label' => 'View case preview →',
            ],
            [
                'slug' => 'all-on-5', 'layout' => 'brief-photo', 'section' => 'more', 'has_full_journey' => true,
                'title' => 'Upper-Arch Rehabilitation with All-on-5 Implants', 'category' => 'IMPLANT REHABILITATION · CASE 04',
                'label' => 'REAL PATIENT JOURNEY',
                'summary' => 'From compromised upper teeth to a fixed implant-supported restoration — with temporary fixed teeth delivered within 24 hours.',
                'image' => '/images/site/5ad760575610.jpg',
                'image_alt' => 'Actual before and after clinical photographs of upper-arch rehabilitation',
                'url' => '/cases/all-on-5', 'cta_label' => 'Explore the complete journey',
            ],
            [
                'slug' => 'all-on-4', 'layout' => 'brief-photo', 'section' => 'more', 'has_full_journey' => true,
                'title' => 'Full-Arch Rehabilitation with All-on-4 Implants', 'category' => 'IMPLANT REHABILITATION · CASE 05',
                'label' => 'REAL PATIENT JOURNEY',
                'summary' => 'A 90-year-old patient’s journey from unstable upper teeth to a fixed, confident smile.',
                'image' => '/images/site/e7536cf07f53.jpg',
                'image_alt' => 'Actual clinical before and after photos showing the upper-arch rehabilitation',
                'url' => '/cases/all-on-4', 'cta_label' => 'Explore the complete journey',
            ],
            [
                'slug' => 'anterior', 'layout' => 'anterior', 'section' => 'more', 'has_full_journey' => true,
                'title' => 'Single Anterior Implant with Immediate Provisional Restoration', 'category' => 'IMMEDIATE IMPLANT · TEMPORARY FIXED CROWN',
                'label' => 'CASE 06 · AESTHETIC ZONE',
                'summary' => 'One damaged front tooth. A fixed provisional crown delivered the same day—with the final crown still pending.',
                'image' => '/images/site/bcff5492c912.jpg',
                'image_alt' => 'Real before and follow-up photos of front-tooth immediate implant provisional',
                'url' => '/cases/anterior', 'cta_label' => 'Explore the complete journey ↗',
            ],
            [
                'slug' => 'ceramic-crowns', 'layout' => 'placeholder', 'section' => 'more', 'has_full_journey' => false,
                'title' => 'Rehabilitation with Ceramic Crowns', 'category' => 'RESTORATIVE & PROSTHODONTICS',
                'label' => '07', 'cta_label' => 'Clinical details & photographs to follow',
            ],
        ];

        foreach ($cases as $order => $case) {
            ClinicalCase::query()->updateOrCreate(['slug' => $case['slug']], [...$case, 'sort_order' => $order, 'is_published' => true]);
        }
    }

    private function seedPublications(): void
    {
        $publication = Publication::query()->updateOrCreate(['slug' => 'clinical-magazine-vol-01-issue-01'], [
            'title' => 'AfriTurkiye Clinical Magazine',
            'volume' => 1,
            'issue' => 1,
            'published_on' => '2026-10-01',
            'page_count' => 122,
            'cover_image' => '/images/site/83b3a2a63364.webp',
            'pages_directory' => 'images/magazine',
            'pdf_url' => null,
            'headline' => 'THE INAUGURAL EDITION · OCTOBER 2026',
            'description' => 'A 122-page clinical publication featuring digital dentistry, scientific research in endodontics and orthodontics, real clinical cases across specialties, and patient education.',
            'is_published' => true,
        ]);

        $publication->chapters()->delete();
        $publication->articles()->delete();

        $chapters = [
            [1, 'Cover', null, false], [2, 'Issue Navigator', null, false], [3, 'Managing Director’s Message', null, false],
            [4, 'About AfriTurkiye', null, false], [7, 'Meet the Team', null, false], [10, 'Our Services', null, false],
            [14, 'Technology & Digital Dentistry', 'Diagnostics, scanning, planning and 3D printing.', true],
            [21, 'Scientific Research', 'Three endodontic and three orthodontic research manuscripts.', true],
            [47, 'Clinical Cases', 'Implants, orthodontics and restorative rehabilitation.', true],
            [111, 'Patient Education', 'Practical oral-health guidance for everyday care.', true],
            [118, 'News & Events', null, false], [119, 'Around AfriTurkiye', null, false],
            [120, 'What’s Coming Next', null, false], [121, 'Contacts & Referrals', null, false],
        ];

        foreach ($chapters as $order => [$page, $title, $description, $featured]) {
            $publication->chapters()->create([
                'page' => $page, 'title' => $title, 'description' => $description, 'is_featured' => $featured, 'sort_order' => $order,
            ]);
        }

        $articles = [
            ['research', 22, 'Carrier-Based Obturation: Fixed vs Variable Taper', 'Endodontics'],
            ['research', 27, 'Apical Gutta-Percha Extrusion: Fixed vs Variable Taper', 'Endodontics'],
            ['research', 32, '2D vs 3D Micro-CT Assessment of Obturation Voids', 'Endodontics'],
            ['research', 37, 'NaOCl Concentration and Clear-Aligner Attachment Bond Strength', 'Orthodontics'],
            ['research', 41, 'NaOCl Concentration, Application Time & Attachment Bond Strength', 'Orthodontics'],
            ['research', 44, 'SEM Evaluation of Enamel after NaOCl Deproteinization', 'Orthodontics'],
            ['case', 48, 'Four-Implant Mandibular Rehabilitation', 'Implantology'],
            ['case', 60, 'Maxillary All-on-Four in an Older Patient', 'Implantology'],
            ['case', 69, 'Clear Aligners for Spacing, Overjet & Deep Bite', 'Orthodontics'],
            ['case', 77, 'Immediate Full-Arch Maxillary Rehabilitation (Five Implants)', 'Implantology'],
            ['case', 89, 'Bilateral Posterior Mandibular Implants', 'Implantology'],
            ['case', 92, 'Early Maxillary Transverse Expansion', 'Orthodontics'],
            ['case', 97, 'Fluorosis & Maxillary Anterior Ceramic Rehabilitation', 'Restorative / Prosthodontics'],
            ['case', 105, 'Immediate Implant with an Anterior Provisional Crown', 'Implantology'],
        ];

        foreach ($articles as $order => [$section, $page, $title, $category]) {
            $publication->articles()->create([
                'section' => $section, 'page' => $page, 'title' => $title, 'category' => $category, 'sort_order' => $order,
            ]);
        }
    }
}

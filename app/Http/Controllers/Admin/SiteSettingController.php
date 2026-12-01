<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Admin\Concerns\StoresUploads;
use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\UpdateSiteSettingsRequest;
use App\Models\SiteSetting;
use Illuminate\Http\JsonResponse;

class SiteSettingController extends Controller
{
    use StoresUploads;

    public function index(): JsonResponse
    {
        return response()->json(['data' => SiteSetting::query()->pluck('value', 'key')]);
    }

    public function update(UpdateSiteSettingsRequest $request): JsonResponse
    {
        foreach ($request->safe()->only(UpdateSiteSettingsRequest::KEYS) as $key => $value) {
            SiteSetting::query()->updateOrCreate(['key' => $key], ['value' => $value]);
        }

        if ($request->hasFile('logo_file')) {
            $current = SiteSetting::query()->where('key', 'logo')->value('value');
            SiteSetting::query()->updateOrCreate(['key' => 'logo'], ['value' => $this->storeUpload($request->file('logo_file'), 'branding', $current)]);
        }

        return $this->index();
    }
}

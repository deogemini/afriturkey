<?php

namespace App\Http\Controllers\Admin\Concerns;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

trait StoresUploads
{
    /**
     * Store an uploaded file on the public disk and return its public URL path.
     * The previous file is removed when it was itself an upload (seeded images are kept).
     */
    protected function storeUpload(?UploadedFile $file, string $folder, ?string $previous = null): ?string
    {
        if (! $file) {
            return $previous;
        }

        $path = $file->store("uploads/{$folder}", 'public');
        $this->deleteUpload($previous);

        return '/storage/'.$path;
    }

    protected function deleteUpload(?string $url): void
    {
        if ($url && Str::startsWith($url, '/storage/uploads/')) {
            Storage::disk('public')->delete(Str::after($url, '/storage/'));
        }
    }
}

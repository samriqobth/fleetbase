<?php

declare(strict_types=1);

// Read only BuildKit mounts. Composer receives JSON in the install process environment.
$githubFile = '/run/secrets/github_token';
$tokenFile = '/run/secrets/registry_token';
$registry = trim((string) getenv('REGISTRY_SERVICE_URL')) ?: 'https://registry.fleetbase.io';

$auth = [];
$github = is_file($githubFile) ? trim((string) file_get_contents($githubFile)) : '';
if ($github !== '') {
    $auth['github-oauth']['github.com'] = $github;
}

$token = is_file($tokenFile) ? trim((string) file_get_contents($tokenFile)) : '';
if ($token !== '') {
    $host = parse_url($registry, PHP_URL_HOST);
    if (!is_string($host) || $host === '') {
        fwrite(STDERR, "REGISTRY_SERVICE_URL ({$registry}) is not a URL, so the registry token has nowhere to go.\n");
        exit(1);
    }
    $port = parse_url($registry, PHP_URL_PORT);

    $auth['bearer'][$port ? "{$host}:{$port}" : $host] = $token;
}

if ($auth !== []) {
    echo json_encode($auth, JSON_UNESCAPED_SLASHES | JSON_THROW_ON_ERROR);
}

<?php

namespace Tests\Feature;

use Tests\TestCase;

class RedisConfigurationTest extends TestCase
{
    public function test_core_provider_supplies_numeric_indexes_after_bootstrap(): void
    {
        $index = config('database.redis.default.database');
        $this->assertIsInt($index);
        $this->assertGreaterThanOrEqual(0, $index);

        foreach (['cache', 'sql', 'geocode-cache'] as $connection) {
            $this->assertSame($index, config("database.redis.{$connection}.database"));
        }
    }
}

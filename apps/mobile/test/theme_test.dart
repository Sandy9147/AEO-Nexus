import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:aeo_nexus_mobile/src/theme/app_theme.dart';

void main() {
  group('AeoNexusTheme Tests', () {
    test('Light theme has correct brand values and brightness', () {
      final theme = AeoNexusTheme.lightTheme;

      expect(theme.brightness, equals(Brightness.light));
      expect(theme.scaffoldBackgroundColor, equals(const Color(0xFFFAFBFA)));
      expect(theme.colorScheme.primary, equals(const Color(0xFF087F75)));
      expect(theme.colorScheme.secondary, equals(const Color(0xFFDCEFE9)));
      expect(theme.colorScheme.surface, equals(const Color(0xFFFFFFFF)));
      expect(theme.colorScheme.onSurface, equals(const Color(0xFF17212B)));
    });

    test('Dark theme has correct dark brand values and brightness', () {
      final darkTheme = AeoNexusTheme.darkTheme;

      expect(darkTheme.brightness, equals(Brightness.dark));
      expect(darkTheme.scaffoldBackgroundColor, equals(const Color(0xFF0E141B)));
      expect(darkTheme.colorScheme.primary, equals(const Color(0xFF0EA497)));
      expect(darkTheme.colorScheme.secondary, equals(const Color(0xFF173330)));
      expect(darkTheme.colorScheme.surface, equals(const Color(0xFF161F28)));
      expect(darkTheme.colorScheme.onPrimary, equals(const Color(0xFF0E141B)));
      expect(darkTheme.colorScheme.onSurface, equals(const Color(0xFFF1F5F9)));
    });

    test('Backward compatible aliases resolve to approved brand tokens', () {
      expect(AeoNexusColors.softBlue, equals(AeoNexusColors.lightTeal));
      expect(AeoNexusColors.softViolet, equals(AeoNexusColors.secondaryMint));
      expect(AeoNexusColors.violetAccent, equals(AeoNexusColors.primary));
      expect(AeoNexusColors.textPrimary, equals(AeoNexusColors.textMain));
      expect(AeoNexusColors.textSecondary, equals(AeoNexusColors.textMuted));
    });
  });
}

import 'package:flutter/material.dart';

/// Official AEO Nexus Mobile Brand Colors
/// Conforming to the Approved Global Design System (Teal / Mint / Canvas)
class AeoNexusColors {
  // Approved Brand Core Palette
  static const Color primary = Color(0xFF087F75);          // Primary Teal
  static const Color primaryHover = Color(0xFF066A63);     // Interactive Dark Teal
  static const Color primaryPressed = Color(0xFF055B55);   // Pressed Teal
  static const Color primaryForeground = Color(0xFFFFFFFF); // Light CTA Foreground
  static const Color background = Color(0xFFFAFBFA);       // Warm Base Canvas
  static const Color surface = Color(0xFFFFFFFF);          // Card & Container White
  static const Color surfaceHover = Color(0xFFF4F6F5);     // Container Hover
  static const Color secondaryMint = Color(0xFFDCEFE9);    // Secondary Mint Accent
  static const Color lightTeal = Color(0xFFEFF7F5);        // Sub-surface Highlight

  // Typography & Borders
  static const Color textMain = Color(0xFF17212B);         // High-contrast Primary Text
  static const Color textMuted = Color(0xFF667085);        // Muted Supporting Text
  static const Color border = Color(0xFFE6EBE9);           // Structural Divider
  static const Color borderStrong = Color(0xFFD0D7D4);     // Input & Active Boundary

  // Semantic Status Accents
  static const Color accentBlue = Color(0xFF3B82F6);       // Informational Accent
  static const Color success = Color(0xFF16865D);          // Positive / Healthy
  static const Color warning = Color(0xFFD99A32);          // Warning / Pending
  static const Color danger = Color(0xFFD9534F);           // Error / Destructive

  // Backward-compatible Aliases
  static const Color softBlue = lightTeal;
  static const Color softViolet = secondaryMint;
  static const Color violetAccent = primary;
  static const Color textPrimary = textMain;
  static const Color textSecondary = textMuted;
}

/// Official AEO Nexus Mobile Dark Theme Colors
class AeoNexusDarkColors {
  static const Color primary = Color(0xFF0EA497);          // High-contrast Dark Teal
  static const Color primaryHover = Color(0xFF087F75);     // Hover Teal
  static const Color primaryForeground = Color(0xFF0E141B); // Dark CTA Foreground
  static const Color background = Color(0xFF0E141B);       // Deep Executive Canvas
  static const Color surface = Color(0xFF161F28);          // Dark Surface Container
  static const Color surfaceHover = Color(0xFF1E2934);     // Elevated Container
  static const Color secondaryMint = Color(0xFF173330);    // Dark Mint Tint
  static const Color lightTeal = Color(0xFF1A2932);        // Dark Teal Highlight

  static const Color textMain = Color(0xFFF1F5F9);         // Crisp Off-White Text
  static const Color textMuted = Color(0xFF94A3B8);        // Muted Slate Text
  static const Color border = Color(0xFF22303E);           // Dark Border
  static const Color borderStrong = Color(0xFF2E3E50);     // Strong Dark Border

  static const Color accentBlue = Color(0xFF60A5FA);       // Dark Info Accent
  static const Color success = Color(0xFF34D399);          // Dark Success Green
  static const Color warning = Color(0xFFFBBF24);          // Dark Warning Amber
  static const Color danger = Color(0xFFF87171);           // Dark Danger Red
}

class AeoNexusTheme {
  /// Official Light Theme
  static ThemeData get lightTheme {
    return ThemeData(
      useMaterial3: true,
      fontFamily: 'Inter',
      brightness: Brightness.light,
      scaffoldBackgroundColor: AeoNexusColors.background,
      colorScheme: const ColorScheme.light(
        primary: AeoNexusColors.primary,
        onPrimary: Colors.white,
        secondary: AeoNexusColors.secondaryMint,
        onSecondary: AeoNexusColors.primary,
        surface: AeoNexusColors.surface,
        onSurface: AeoNexusColors.textMain,
        error: AeoNexusColors.danger,
        onError: Colors.white,
      ),
      appBarTheme: const AppBarTheme(
        backgroundColor: AeoNexusColors.surface,
        elevation: 0,
        centerTitle: false,
        iconTheme: IconThemeData(color: AeoNexusColors.textMain),
        titleTextStyle: TextStyle(
          color: AeoNexusColors.textMain,
          fontSize: 18,
          fontWeight: FontWeight.w600,
          fontFamily: 'Inter',
        ),
      ),
      cardTheme: CardThemeData(
        color: AeoNexusColors.surface,
        elevation: 0,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(12),
          side: const BorderSide(color: AeoNexusColors.border),
        ),
      ),
      elevatedButtonTheme: ElevatedButtonThemeData(
        style: ElevatedButton.styleFrom(
          backgroundColor: AeoNexusColors.primary,
          foregroundColor: Colors.white,
          elevation: 0,
          padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 12),
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(8),
          ),
          textStyle: const TextStyle(
            fontSize: 14,
            fontWeight: FontWeight.w600,
            fontFamily: 'Inter',
          ),
        ),
      ),
      inputDecorationTheme: InputDecorationTheme(
        filled: true,
        fillColor: AeoNexusColors.surface,
        contentPadding: const EdgeInsets.symmetric(horizontal: 14, vertical: 12),
        border: OutlineInputBorder(
          borderRadius: BorderRadius.circular(8),
          borderSide: const BorderSide(color: AeoNexusColors.border),
        ),
        enabledBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(8),
          borderSide: const BorderSide(color: AeoNexusColors.border),
        ),
        focusedBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(8),
          borderSide: const BorderSide(color: AeoNexusColors.primary, width: 2),
        ),
        errorBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(8),
          borderSide: const BorderSide(color: AeoNexusColors.danger),
        ),
      ),
    );
  }

  /// Official Dark Theme
  static ThemeData get darkTheme {
    return ThemeData(
      useMaterial3: true,
      fontFamily: 'Inter',
      brightness: Brightness.dark,
      scaffoldBackgroundColor: AeoNexusDarkColors.background,
      colorScheme: const ColorScheme.dark(
        primary: AeoNexusDarkColors.primary,
        onPrimary: AeoNexusDarkColors.background,
        secondary: AeoNexusDarkColors.secondaryMint,
        onSecondary: AeoNexusDarkColors.textMain,
        surface: AeoNexusDarkColors.surface,
        onSurface: AeoNexusDarkColors.textMain,
        error: AeoNexusDarkColors.danger,
        onError: Colors.white,
      ),
      appBarTheme: const AppBarTheme(
        backgroundColor: AeoNexusDarkColors.surface,
        elevation: 0,
        centerTitle: false,
        iconTheme: IconThemeData(color: AeoNexusDarkColors.textMain),
        titleTextStyle: TextStyle(
          color: AeoNexusDarkColors.textMain,
          fontSize: 18,
          fontWeight: FontWeight.w600,
          fontFamily: 'Inter',
        ),
      ),
      cardTheme: CardThemeData(
        color: AeoNexusDarkColors.surface,
        elevation: 0,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(12),
          side: const BorderSide(color: AeoNexusDarkColors.border),
        ),
      ),
      elevatedButtonTheme: ElevatedButtonThemeData(
        style: ElevatedButton.styleFrom(
          backgroundColor: AeoNexusDarkColors.primary,
          foregroundColor: AeoNexusDarkColors.background,
          elevation: 0,
          padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 12),
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(8),
          ),
          textStyle: const TextStyle(
            fontSize: 14,
            fontWeight: FontWeight.w600,
            fontFamily: 'Inter',
          ),
        ),
      ),
      inputDecorationTheme: InputDecorationTheme(
        filled: true,
        fillColor: AeoNexusDarkColors.surface,
        contentPadding: const EdgeInsets.symmetric(horizontal: 14, vertical: 12),
        border: OutlineInputBorder(
          borderRadius: BorderRadius.circular(8),
          borderSide: const BorderSide(color: AeoNexusDarkColors.border),
        ),
        enabledBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(8),
          borderSide: const BorderSide(color: AeoNexusDarkColors.border),
        ),
        focusedBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(8),
          borderSide: const BorderSide(color: AeoNexusDarkColors.primary, width: 2),
        ),
        errorBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(8),
          borderSide: const BorderSide(color: AeoNexusDarkColors.danger),
        ),
      ),
    );
  }
}

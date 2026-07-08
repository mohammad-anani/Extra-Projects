#pragma once

#ifdef _WIN32
  #ifdef BUSINESS_EXPORTS
    #define BUSINESS_API __declspec(dllexport)
  #else
    #define BUSINESS_API __declspec(dllimport)
  #endif
#else
  #define BUSINESS_API
#endif

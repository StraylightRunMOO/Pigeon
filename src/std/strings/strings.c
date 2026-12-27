#include "strings.h"

// strings module is pure Pigeon - no foreign methods needed

#include "strings.pg.inc"

const char* pigeonStringsSource() {
  return stringsModuleSource;
}

PigeonForeignMethodFn pigeonStringsBindForeignMethod(PigeonVM* PIGEON_MAYBE_UNUSED vm,
                                                 const char* PIGEON_MAYBE_UNUSED className,
                                                 bool PIGEON_MAYBE_UNUSED isStatic,
                                                 const char* PIGEON_MAYBE_UNUSED signature)
{
  // Pure Pigeon module - no foreign methods
  return NULL;
}

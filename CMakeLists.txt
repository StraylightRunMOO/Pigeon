cmake_minimum_required(VERSION 3.15)

project(Pigeon
    VERSION 0.5.0
    DESCRIPTION "A small, fast, class-based concurrent scripting language"
    LANGUAGES C
)

include(FetchContent)
if(NOT EMSCRIPTEN)
    find_package(Threads REQUIRED)
endif()

# Set C standard. C11 is required by Suspenders/Memento.
set(CMAKE_C_STANDARD 11)
set(CMAKE_C_STANDARD_REQUIRED ON)
set(CMAKE_C_EXTENSIONS OFF)

# ---------------------------------------------------------------------------
# Header-only deps. Prefer sibling checkouts; otherwise FetchContent these tags.
# ---------------------------------------------------------------------------
set(PIGEON_MEMENTO_GIT_TAG "v3.1.1")
set(PIGEON_SUSPENDERS_GIT_TAG "v1.2.2")
set(PIGEON_SWIZZ_GIT_TAG "v1.1.3")

set(PIGEON_SUSPENDERS_SOURCE "" CACHE PATH "Optional local suspenders.h tree")
set(PIGEON_MEMENTO_SOURCE "" CACHE PATH "Optional local memento tree")

if(NOT PIGEON_SUSPENDERS_SOURCE AND EXISTS "${CMAKE_CURRENT_SOURCE_DIR}/../suspenders.h/include/suspenders.h")
    set(PIGEON_SUSPENDERS_SOURCE "${CMAKE_CURRENT_SOURCE_DIR}/../suspenders.h")
endif()
if(NOT PIGEON_MEMENTO_SOURCE AND EXISTS "${CMAKE_CURRENT_SOURCE_DIR}/../memento/include/memento.h")
    set(PIGEON_MEMENTO_SOURCE "${CMAKE_CURRENT_SOURCE_DIR}/../memento")
endif()

if(PIGEON_MEMENTO_SOURCE)
    set(memento_SOURCE_DIR "${PIGEON_MEMENTO_SOURCE}")
    message(STATUS "Memento: local ${memento_SOURCE_DIR}")
else()
    FetchContent_Declare(
        memento
        GIT_REPOSITORY https://github.com/StraylightRunMOO/memento.git
        GIT_TAG        ${PIGEON_MEMENTO_GIT_TAG}
        GIT_SHALLOW    TRUE
    )
    FetchContent_GetProperties(memento)
    if(NOT memento_POPULATED)
        FetchContent_Populate(memento)
    endif()
    message(STATUS "Memento: FetchContent ${PIGEON_MEMENTO_GIT_TAG} -> ${memento_SOURCE_DIR}")
endif()
set(MEMENTO_INCLUDE_DIR "${memento_SOURCE_DIR}/include")

if(PIGEON_SUSPENDERS_SOURCE)
    set(suspenders_SOURCE_DIR "${PIGEON_SUSPENDERS_SOURCE}")
    message(STATUS "Suspenders: local ${suspenders_SOURCE_DIR}")
else()
    FetchContent_Declare(
        suspenders
        GIT_REPOSITORY https://github.com/StraylightRunMOO/suspenders.h.git
        GIT_TAG        ${PIGEON_SUSPENDERS_GIT_TAG}
        GIT_SHALLOW    TRUE
    )
    FetchContent_GetProperties(suspenders)
    if(NOT suspenders_POPULATED)
        FetchContent_Populate(suspenders)
    endif()
    message(STATUS "Suspenders: FetchContent ${PIGEON_SUSPENDERS_GIT_TAG} -> ${suspenders_SOURCE_DIR}")
endif()
set(SUSPENDERS_INCLUDE_DIR "${suspenders_SOURCE_DIR}/include")

# ---------------------------------------------------------------------------
# Swizz.h (header-only hash table). Prefer sibling checkout.
# ---------------------------------------------------------------------------
set(PIGEON_SWIZZ_SOURCE "" CACHE PATH "Optional local swizz.h tree")

if(NOT PIGEON_SWIZZ_SOURCE AND EXISTS "${CMAKE_CURRENT_SOURCE_DIR}/../swizz.h/swizz.h")
    set(PIGEON_SWIZZ_SOURCE "${CMAKE_CURRENT_SOURCE_DIR}/../swizz.h")
endif()

if(PIGEON_SWIZZ_SOURCE)
    set(swizz_SOURCE_DIR "${PIGEON_SWIZZ_SOURCE}")
    message(STATUS "Swizz: local ${swizz_SOURCE_DIR}")
else()
    FetchContent_Declare(
        swizz
        GIT_REPOSITORY https://github.com/StraylightRunMOO/swizz.h.git
        GIT_TAG        ${PIGEON_SWIZZ_GIT_TAG}
        GIT_SHALLOW    TRUE
    )
    FetchContent_GetProperties(swizz)
    if(NOT swizz_POPULATED)
        FetchContent_Populate(swizz)
    endif()
    message(STATUS "Swizz: FetchContent ${PIGEON_SWIZZ_GIT_TAG} -> ${swizz_SOURCE_DIR}")
endif()
set(SWIZZ_INCLUDE_DIR "${swizz_SOURCE_DIR}")

set(PIGEON_RUNTIME_LIBS)
if(NOT EMSCRIPTEN)
    list(APPEND PIGEON_RUNTIME_LIBS Threads::Threads)
endif()
if(UNIX AND NOT APPLE AND NOT EMSCRIPTEN)
    find_package(PkgConfig QUIET)
    if(PKG_CONFIG_FOUND)
        pkg_check_modules(LIBURING liburing>=2.0)
    endif()
    if(NOT LIBURING_FOUND)
        find_path(LIBURING_INCLUDE_DIR NAMES liburing.h)
        find_library(LIBURING_LIBRARY NAMES uring)
        if(LIBURING_INCLUDE_DIR AND LIBURING_LIBRARY)
            set(LIBURING_FOUND TRUE)
            set(LIBURING_INCLUDE_DIRS ${LIBURING_INCLUDE_DIR})
            set(LIBURING_LIBRARIES ${LIBURING_LIBRARY})
        endif()
    endif()
    if(NOT LIBURING_FOUND)
        message(FATAL_ERROR "liburing not found. Install liburing-dev or set PIGEON paths.")
    endif()
    list(APPEND PIGEON_RUNTIME_LIBS ${LIBURING_LIBRARIES})
endif()

# Build options
option(BUILD_SHARED_LIBS "Build shared library instead of static" OFF)
option(BUILD_TESTS "Build test executable" ON)
option(PIGEON_NAN_TAGGING "Enable NaN tagging optimization" ON)

# Output directories
set(CMAKE_ARCHIVE_OUTPUT_DIRECTORY ${CMAKE_BINARY_DIR}/lib)
set(CMAKE_LIBRARY_OUTPUT_DIRECTORY ${CMAKE_BINARY_DIR}/lib)
set(CMAKE_RUNTIME_OUTPUT_DIRECTORY ${CMAKE_BINARY_DIR}/bin)

# Pigeon VM source files (pigeon_runtime.c is the Memento + Suspenders impl TU)
set(PIGEON_VM_SOURCES
    src/vm/pigeon_compiler.c
    src/vm/pigeon_core.c
    src/vm/pigeon_debug.c
    src/vm/pigeon_primitive.c
    src/vm/pigeon_utils.c
    src/vm/pigeon_value.c
    src/vm/pigeon_vm.c
    src/vm/pigeon_iterator.c
    src/vm/pigeon_runtime.c
)

set(PIGEON_VM_HEADERS
    src/vm/pigeon_common.h
    src/vm/pigeon_compiler.h
    src/vm/pigeon_core.h
    src/vm/pigeon_debug.h
    src/vm/pigeon_math.h
    src/vm/pigeon_opcodes.h
    src/vm/pigeon_primitive.h
    src/vm/pigeon_utils.h
    src/vm/pigeon_value.h
    src/vm/pigeon_vm.h
)

# Pigeon optional modules
set(PIGEON_OPT_SOURCES
    src/optional/pigeon_opt_random.c
)

set(PIGEON_OPT_HEADERS
    src/optional/pigeon_opt_random.h
)

# Pigeon standard library modules
set(PIGEON_STDLIB_SOURCES
    src/std/pigeon_stdlib.c
    src/std/io/io.c
    src/std/fs/fs.c
    src/std/os/os.c
    src/std/strconv/strconv.c
    src/std/time/time.c
    src/std/math/math.c
    src/std/math/random/random_module.c
    src/std/strings/strings.c
    src/std/meta/meta.c
    src/std/meta/reflection/reflection.c
    src/std/encoding/json/json.c
)

# .c files #include generated .pg.inc; rebuild when the Pigeon source changes.
set_source_files_properties(src/vm/pigeon_core.c PROPERTIES
    OBJECT_DEPENDS ${CMAKE_CURRENT_SOURCE_DIR}/src/vm/pigeon_core.pg.inc)
set_source_files_properties(src/optional/pigeon_opt_random.c PROPERTIES
    OBJECT_DEPENDS ${CMAKE_CURRENT_SOURCE_DIR}/src/optional/pigeon_opt_random.pg.inc)
set_source_files_properties(src/std/fs/fs.c PROPERTIES
    OBJECT_DEPENDS ${CMAKE_CURRENT_SOURCE_DIR}/src/std/fs/fs.pg.inc)
set_source_files_properties(src/std/io/io.c PROPERTIES
    OBJECT_DEPENDS ${CMAKE_CURRENT_SOURCE_DIR}/src/std/io/io.pg.inc)
set_source_files_properties(src/std/os/os.c PROPERTIES
    OBJECT_DEPENDS ${CMAKE_CURRENT_SOURCE_DIR}/src/std/os/os.pg.inc)
set_source_files_properties(src/std/time/time.c PROPERTIES
    OBJECT_DEPENDS ${CMAKE_CURRENT_SOURCE_DIR}/src/std/time/time.pg.inc)
set_source_files_properties(src/std/strconv/strconv.c PROPERTIES
    OBJECT_DEPENDS ${CMAKE_CURRENT_SOURCE_DIR}/src/std/strconv/strconv.pg.inc)
set_source_files_properties(src/std/math/math.c PROPERTIES
    OBJECT_DEPENDS ${CMAKE_CURRENT_SOURCE_DIR}/src/std/math/math.pg.inc)
set_source_files_properties(src/std/math/random/random_module.c PROPERTIES
    OBJECT_DEPENDS ${CMAKE_CURRENT_SOURCE_DIR}/src/std/math/random/random.pg.inc)
set_source_files_properties(src/std/strings/strings.c PROPERTIES
    OBJECT_DEPENDS ${CMAKE_CURRENT_SOURCE_DIR}/src/std/strings/strings.pg.inc)
set_source_files_properties(src/std/meta/meta.c PROPERTIES
    OBJECT_DEPENDS ${CMAKE_CURRENT_SOURCE_DIR}/src/std/meta/meta.pg.inc)
set_source_files_properties(src/std/meta/reflection/reflection.c PROPERTIES
    OBJECT_DEPENDS ${CMAKE_CURRENT_SOURCE_DIR}/src/std/meta/reflection/reflection.pg.inc)
set_source_files_properties(src/std/encoding/json/json.c PROPERTIES
    OBJECT_DEPENDS ${CMAKE_CURRENT_SOURCE_DIR}/src/std/encoding/json/json.pg.inc)

set(PIGEON_STDLIB_HEADERS
    src/std/pigeon_stdlib.h
    src/std/io/io.h
    src/std/fs/fs.h
    src/std/os/os.h
    src/std/strconv/strconv.h
    src/std/time/time.h
    src/std/math/math.h
    src/std/math/random/random.h
    src/std/math/random/random_module.h
    src/std/strings/strings.h
    src/std/meta/meta.h
    src/std/meta/reflection/reflection.h
    src/std/encoding/json/json.h
)

# Public headers.
set(PIGEON_PUBLIC_HEADERS
    src/include/pigeon.h
    src/include/pigeon.hpp
)

# Static library target (libpigeon.a).
add_library(pigeon STATIC
    ${PIGEON_VM_SOURCES}
    ${PIGEON_VM_HEADERS}
    ${PIGEON_OPT_SOURCES}
    ${PIGEON_OPT_HEADERS}
    ${PIGEON_STDLIB_SOURCES}
    ${PIGEON_STDLIB_HEADERS}
    ${PIGEON_PUBLIC_HEADERS}
)
add_library(Pigeon::pigeon ALIAS pigeon)

target_include_directories(pigeon
    PUBLIC
        $<BUILD_INTERFACE:${CMAKE_CURRENT_SOURCE_DIR}/src/include>
        $<INSTALL_INTERFACE:include>
    PRIVATE
        ${CMAKE_CURRENT_SOURCE_DIR}/src/vm
        ${CMAKE_CURRENT_SOURCE_DIR}/src/optional
        ${CMAKE_CURRENT_SOURCE_DIR}/src/std
        ${MEMENTO_INCLUDE_DIR}
        ${SUSPENDERS_INCLUDE_DIR}
        ${SWIZZ_INCLUDE_DIR}
)

if(LIBURING_FOUND)
    target_include_directories(pigeon PRIVATE ${LIBURING_INCLUDE_DIRS})
endif()

# _GNU_SOURCE is defined in the .c files that include suspenders.h.

# Compiler definitions
if(NOT PIGEON_NAN_TAGGING)
    target_compile_definitions(pigeon PRIVATE PIGEON_NAN_TAGGING=0)
endif()

# Platform-specific settings
if(WIN32)
    target_compile_definitions(pigeon PRIVATE _CRT_SECURE_NO_WARNINGS)
endif()

if(UNIX AND NOT APPLE)
    target_link_libraries(pigeon PUBLIC m ${PIGEON_RUNTIME_LIBS})
elseif(CMAKE_SYSTEM_NAME MATCHES "BSD")
    target_link_libraries(pigeon PUBLIC m ${PIGEON_RUNTIME_LIBS})
else()
    target_link_libraries(pigeon PUBLIC ${PIGEON_RUNTIME_LIBS})
endif()

# Compiler warnings and optimizations
if(MSVC)
    target_compile_options(pigeon PRIVATE /W4)
else()
    target_compile_options(pigeon PRIVATE -Wall -Wextra -Werror=implicit-function-declaration)
endif()

if(EMSCRIPTEN)
    add_subdirectory(try)
else()
    # Shared library target (libpigeon.so)
    add_library(pigeon_shared SHARED
        ${PIGEON_VM_SOURCES}
        ${PIGEON_VM_HEADERS}
        ${PIGEON_OPT_SOURCES}
        ${PIGEON_OPT_HEADERS}
        ${PIGEON_STDLIB_SOURCES}
        ${PIGEON_STDLIB_HEADERS}
        ${PIGEON_PUBLIC_HEADERS}
    )
    add_library(Pigeon::pigeon_shared ALIAS pigeon_shared)

    set_target_properties(pigeon_shared PROPERTIES
        OUTPUT_NAME pigeon
        VERSION ${PROJECT_VERSION}
        SOVERSION ${PROJECT_VERSION_MAJOR}
    )

    target_include_directories(pigeon_shared
        PUBLIC
            $<BUILD_INTERFACE:${CMAKE_CURRENT_SOURCE_DIR}/src/include>
            $<INSTALL_INTERFACE:include>
        PRIVATE
            ${CMAKE_CURRENT_SOURCE_DIR}/src/vm
            ${CMAKE_CURRENT_SOURCE_DIR}/src/optional
            ${CMAKE_CURRENT_SOURCE_DIR}/src/std
            ${MEMENTO_INCLUDE_DIR}
            ${SUSPENDERS_INCLUDE_DIR}
            ${SWIZZ_INCLUDE_DIR}
    )

    if(LIBURING_FOUND)
        target_include_directories(pigeon_shared PRIVATE ${LIBURING_INCLUDE_DIRS})
    endif()

    if(NOT PIGEON_NAN_TAGGING)
        target_compile_definitions(pigeon_shared PRIVATE PIGEON_NAN_TAGGING=0)
    endif()

    if(WIN32)
        target_compile_definitions(pigeon_shared PRIVATE _CRT_SECURE_NO_WARNINGS)
    endif()

    if(UNIX AND NOT APPLE)
        target_link_libraries(pigeon_shared PUBLIC m ${PIGEON_RUNTIME_LIBS})
    elseif(CMAKE_SYSTEM_NAME MATCHES "BSD")
        target_link_libraries(pigeon_shared PUBLIC m ${PIGEON_RUNTIME_LIBS})
    else()
        target_link_libraries(pigeon_shared PUBLIC ${PIGEON_RUNTIME_LIBS})
    endif()

    if(MSVC)
        target_compile_options(pigeon_shared PRIVATE /W4)
    else()
        target_compile_options(pigeon_shared PRIVATE -Wall -Wextra -Werror=implicit-function-declaration)
    endif()

    # Test executable
    if(BUILD_TESTS)
        file(GLOB PIGEON_API_TEST_SOURCES test/api/*.c)
        file(GLOB PIGEON_API_TEST_HEADERS test/api/*.h)

        add_executable(pigeon_test
            test/main.c
            test/test.c
            test/test.h
            ${PIGEON_API_TEST_SOURCES}
            ${PIGEON_API_TEST_HEADERS}
        )

        target_include_directories(pigeon_test PRIVATE
            ${CMAKE_CURRENT_SOURCE_DIR}/src/include
            ${CMAKE_CURRENT_SOURCE_DIR}/src/vm
            ${CMAKE_CURRENT_SOURCE_DIR}/src/optional
            ${CMAKE_CURRENT_SOURCE_DIR}/src/std
        )

        target_link_libraries(pigeon_test PRIVATE pigeon)

        enable_testing()
        add_test(NAME pigeon_test COMMAND pigeon_test)
    endif()

    add_subdirectory(tools)
endif()

# Installation rules
include(GNUInstallDirs)

if(NOT EMSCRIPTEN)
install(TARGETS pigeon pigeon_shared
    EXPORT PigeonTargets
    ARCHIVE DESTINATION ${CMAKE_INSTALL_LIBDIR}
    LIBRARY DESTINATION ${CMAKE_INSTALL_LIBDIR}
    RUNTIME DESTINATION ${CMAKE_INSTALL_BINDIR}
)

install(FILES ${PIGEON_PUBLIC_HEADERS}
    DESTINATION ${CMAKE_INSTALL_INCLUDEDIR}
)

# Export targets
install(EXPORT PigeonTargets
    FILE PigeonTargets.cmake
    NAMESPACE Pigeon::
    DESTINATION ${CMAKE_INSTALL_LIBDIR}/cmake/Pigeon
)

# Create config file
include(CMakePackageConfigHelpers)

configure_package_config_file(
    ${CMAKE_CURRENT_SOURCE_DIR}/cmake/PigeonConfig.cmake.in
    ${CMAKE_CURRENT_BINARY_DIR}/PigeonConfig.cmake
    INSTALL_DESTINATION ${CMAKE_INSTALL_LIBDIR}/cmake/Pigeon
)

write_basic_package_version_file(
    ${CMAKE_CURRENT_BINARY_DIR}/PigeonConfigVersion.cmake
    VERSION ${PROJECT_VERSION}
    COMPATIBILITY SameMajorVersion
)

install(FILES
    ${CMAKE_CURRENT_BINARY_DIR}/PigeonConfig.cmake
    ${CMAKE_CURRENT_BINARY_DIR}/PigeonConfigVersion.cmake
    DESTINATION ${CMAKE_INSTALL_LIBDIR}/cmake/Pigeon
)
endif()

# WASM playground for the docs Try page. Built only under emcmake.

add_executable(pigeon_try main.try.c)

target_include_directories(pigeon_try PRIVATE
    ${CMAKE_SOURCE_DIR}/src/include
)

target_link_libraries(pigeon_try PRIVATE pigeon)

set_target_properties(pigeon_try PROPERTIES
    OUTPUT_NAME pigeon_try
    SUFFIX ".js"
    RUNTIME_OUTPUT_DIRECTORY ${CMAKE_BINARY_DIR}/bin
)

# SHELL: keeps commas inside -s lists away from CMake's argument splitting.
target_link_options(pigeon_try PRIVATE
    "SHELL:-s WASM=1"
    "SHELL:-s FILESYSTEM=0"
    "SHELL:-s EXIT_RUNTIME=0"
    "SHELL:-s ENVIRONMENT=web"
    "SHELL:-s MODULARIZE=0"
    "SHELL:-s ALLOW_MEMORY_GROWTH=1"
    "SHELL:-s EXPORTED_FUNCTIONS=_pigeon_compile,_malloc,_free"
    "SHELL:-s EXPORTED_RUNTIME_METHODS=ccall,cwrap"
    "SHELL:-s INCOMING_MODULE_JS_API=print,printErr,onRuntimeInitialized"
)

add_custom_command(TARGET pigeon_try POST_BUILD
    COMMAND ${CMAKE_COMMAND} -E copy
        $<TARGET_FILE:pigeon_try>
        ${CMAKE_SOURCE_DIR}/doc/site/static/pigeon_try.js
    COMMAND ${CMAKE_COMMAND} -E copy
        $<TARGET_FILE_DIR:pigeon_try>/pigeon_try.wasm
        ${CMAKE_SOURCE_DIR}/doc/site/static/pigeon_try.wasm
    COMMENT "Copying pigeon_try.js/wasm into doc/site/static"
)

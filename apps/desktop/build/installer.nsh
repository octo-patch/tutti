; Keep user state in %USERPROFILE%\.tutti, but remove command shims that
; the packaged app created outside electron-builder's installation directory.
!ifdef BUILD_UNINSTALLER
Function un.RemoveOwnedTuttiShim
  Exch $0
  Push $1
  Push $2

  ClearErrors
  FileOpen $1 "$0" r
  IfErrors done
  FileRead $1 $2
  FileRead $1 $2
  FileClose $1
  StrCmp $2 "rem Tutti CLI shim$\r$\n" 0 done
  Delete "$0"

done:
  Pop $2
  Pop $1
  Pop $0
FunctionEnd
!endif

!macro customUnInstall
  Push "$PROFILE\.tutti\bin\tutti.cmd"
  Call un.RemoveOwnedTuttiShim
  Push "$PROFILE\.local\bin\tutti.cmd"
  Call un.RemoveOwnedTuttiShim
  Push "$PROFILE\bin\tutti.cmd"
  Call un.RemoveOwnedTuttiShim
!macroend

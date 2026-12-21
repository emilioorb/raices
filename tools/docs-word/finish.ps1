# Actualiza el índice de cada Word y exporta su PDF. Requiere Microsoft Word.
$dir = Resolve-Path (Join-Path $PSScriptRoot "..\..\docs\word")
foreach ($file in Get-ChildItem $dir -Filter *.docx) {
  $word = New-Object -ComObject Word.Application
  $word.Visible = $false
  $word.DisplayAlerts = 0
  try {
    $doc = $word.Documents.Open($file.FullName, $false, $false)
    if ($doc.TablesOfContents.Count -gt 0) { $doc.TablesOfContents.Item(1).Update(); $doc.Save() }
    $doc.ExportAsFixedFormat([IO.Path]::ChangeExtension($file.FullName, ".pdf"), 17)
    $file.Name
    $doc.Close($false)
  } catch { "aviso en $($file.Name): $($_.Exception.Message)" }
  finally { try { $word.Quit() } catch {} }
}

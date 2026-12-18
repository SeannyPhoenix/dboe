package main

import (
	"fmt"
	"io"
	"os"

	"github.com/seannyphoenix/bogie/pkg/csvmum"
	"github.com/seannyphoenix/dboe/pkg/record"
)

const SELF = "ffffffff-ffff-ffff-ffff-ffffffffffff"
const NIL = "00000000-0000-0000-0000-000000000000"

func main() {
	err := buildVault()
	if err != nil {
		fmt.Println("Error building vault:", err)
		os.Exit(1)
	}
}

func buildVault() error {
	if len(os.Args) < 3 {
		fmt.Println("Usage: vault <csv-file> <vault-dir>")
		os.Exit(1)
	}

	csvFile := os.Args[1]
	vaultDir := os.Args[2]

	file, err := os.OpenFile(csvFile, os.O_RDWR|os.O_CREATE, 0755)
	if err != nil {
		return fmt.Errorf("open CSV file: %w", err)
	}
	defer func() {
		if err := file.Close(); err != nil {
			panic(err)
		}
	}()

	csvu, err := csvmum.NewUnmarshaler[record.Record](file)
	if err != nil {
		return fmt.Errorf("new CSV unmarshaler: %w", err)
	}

	var records = make(map[string]record.Record)
	for {
		var r record.Record
		err := csvu.Unmarshal(&r)
		if err == io.EOF {
			break
		}
		if err != nil {
			return fmt.Errorf("unmarshal record: %w", err)
		}
		records[r.ID] = r
	}

	for _, r := range records {
		if r.Entity == NIL {
			continue
		}
		filename := fmt.Sprintf("%s/%s.md", vaultDir, r.ID)
		contents := fmt.Sprintf("---\nid: \"[[%s]]\"\ntimestamp: \"%s\"\nentity: \"[[%s]]\"\nrelationship: \"[[%s]]\"\ndata: \"[[%s]]\"\n---", r.ID, r.Timestamp, r.Entity, r.Relationship, r.Data)
		fmt.Printf("Writing file: %s\n", filename)
		err := os.WriteFile(filename, []byte(contents), 0644)
		if err != nil {
			return fmt.Errorf("write file %s: %w", filename, err)
		}
	}
	return nil
}
